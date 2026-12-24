// Part 2 of the TMCV Q2FY27 update: verdict, view, valuation, risks; writes updates/Q2FY27.json.
// Run via: node tools/authoring/TMCV.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const { M, F, V, SC, prev, est, act, q1, mg, rpu, r1, n0, chgE, SRC, results, ops, quotes, estimates, DATE, RD } = require('./TMCV.update-Q2FY27.js');
const pct = (a, b) => r1((a / b - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const sg = v => (v >= 0 ? '+' : '−') + Math.abs(v);
const out = {
  symbol: 'TMCV', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volumes far ahead, margin behind: commodities cap the upcycle. Target ₹${n0(V.tp)}; the price fall makes it a ${rating}`,
  verdict: `A volume beat and a margin miss: revenue ${pct(act.rev, est.rev)}% and EBITDA ${pct(act.ebitda, est.ebitda)}% above our path, but the margin ${Math.round((mg(est) - mg(act)) * 100)} bp below it, with 150-200 bp more commodity pressure guided for Q3. FY27E EPS ${sg(chgE(0))}%, FY28-29E ${chgE(1)}% / ${chgE(2)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)}, after a 9% fall since our initiation, the stock offers ${Math.round(V.upside)}% upside: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Wholesales ${n0(act.vol)} (+42% YoY) against our ~${n0(est.vol)}: domestic +30% (HCV +41%) on the GST-cut and infrastructure cycle, and exports 21,132 (+177%) as the Indonesia order ramped to 4,500-5,000 units a month. Revenue ₹${n0(act.rev)} cr (+42% YoY), ${pct(act.rev, est.rev)}% above our path; the street, which had the volumes, called it a miss on price per vehicle (₹${rpu(act).toFixed(2)} lakh, flat YoY and QoQ despite three price rises: Indonesia mix).`,
    `EBITDA ₹${n0(act.ebitda)} cr (+31% YoY); margin ${r1(mg(act))}% on Screener's basis (company 11.7%, flat QoQ, −90 bp YoY) against our ${r1(mg(est))}%. Steel and rubber cost 590 bp YoY; price rises (2% April, 2.5% July) and volume leverage recovered most of it. PAT ₹${n0(act.pat)} cr (our path ₹${n0(est.pat)} cr) includes ~₹220 cr of net exceptional gains.`,
    'Cash is the standout: free cash flow ₹4,600 cr (incl. a ~₹2,700 cr working-capital release, partly timing) took standalone net cash to ₹11,300 cr from ₹7,100 cr in June, ahead of the Iveco settlement (30-Oct). H1 VAHAN share 36.2% (+110 bp), HCV 55.7%.',
    `What changed: volume is ~${r1((F.volume[0] / 479900 - 1) * 100)}% higher for FY27E (exports 71k, domestic +15%), but FY27-29E EBITDA margin falls ~70-100 bp to ${estimates.drivers[4][2].join(' / ')}%. FY28-29E volumes now grow ~0% off the pulled-forward base. Method and the 11.2x Sep-28E SOTP multiple unchanged; Iveco stays outside our numbers.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation called TMCV "a great franchise near the top of its cycle" with costs as the swing factor. Q2 confirmed both halves, more strongly than we had assumed. Volume was not the question: H1 wholesales grew 35%, domestic share rose 110 bp, and Indonesia is shipping at the top of its planned run-rate. Margin is: a 590 bp YoY commodity headwind held the margin at 11.7% despite 42% volume growth, and management guides another 150-200 bp of pressure in Q3 before price.',
    'We now model FY27E volume of ~532k (+24%, was +12%): H1 actual, H2 domestic +6% (Q3 demand "high single to low double digit", Q4 laps the record post-GST-cut quarter) and exports of ~21k a quarter. Indonesia ends in FY28 (70k in total), so exports fall to 56k and 32k, and FY28-29E volumes are flat. Revenue per vehicle falls 1.1% in FY27E (Indonesia mix) and recovers 3-3.5% a year as exports shrink.',
    'Margins: FY27E 11.3% (H1 11.3%, Q3 ~10.8%, Q4 ~11.8%), FY28E 12.0% and FY29E 11.8%, below the 12.9% of FY26. Net, FY27E EPS rises slightly (more volume, more treasury income), and FY28-29E EPS fall 2-3%. Cash generation is better than we modelled: net cash rose ₹4.2K cr in the quarter, faster than our FY27E free-cash path, and each ₹1K cr of extra cash is worth ~₹2.7 a share: a modest upside risk to the target if the working-capital release does not reverse.',
  ],
  valuation: {
    rows: [
      ['SOTP via EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr (11x operations + Tata Capital stake) plus net cash`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (11x Sep-28E EV/EBITDA for operations, from TMCV's own forward multiple since listing adjusted for the auto-OEM de-rating, plus the Tata Capital stake at its 30-Sep value less 20%, carried as ${ev.mult}x; the add-on moves by <0.01x with the new EBITDA, so we leave it). Iveco is still valued at cost: the tender closes on the update date and settlement is due 30-Oct. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 26-Oct-2026 close of ₹${n0(M.price.last)}: the stock fell 4.4% on results day and 3.0% on 26-Oct. Post-results street targets: ICICI Securities ₹450 (Add, from ₹465), Nuvama ₹480 (Buy, from ₹525; 13x Sep-28E core plus ₹103 for Iveco and Tata Capital), BofA ₹515, UBS ₹645 (Buy); Bloomberg consensus ₹510. Ours sits at the bottom of the range: we give Iveco nothing and model lower FY28-29E margins than most.`,
    scen: [['Bear', SC.bear.tp, '~10.2x: domestic CV cycle turns in FY28, margin ~10.5%, exports fade after Indonesia'], ['Base', V.tp, `${ev.mult}x Sep-28E SOTP`], ['Bull', SC.bull.tp, '~12.2x: upcycle runs to FY29, share toward 40%, commodities ease, margin ~13%']],
  },
  risks: [
    'Commodities: steel (safeguard duty), rubber and aluminium; Q3 guided 150-200 bp worse before pricing.',
    'Cycle: H2FY27 laps the GST-cut surge; FY28-29 volumes depend on freight, infrastructure spending and fleet profits.',
    'Exports: Indonesia (~70k units) ends in FY28 with no repeat order assumed; Middle East still weak.',
    'Iveco: a €3.8 bn acquisition at the 80% threshold brings European cyclicality, integration and leverage (not in our numbers).',
    'Working capital: part of Q2\'s ₹2,700 cr release is timing and may reverse in H2.',
    'Upside risks: steel duty relief, faster price pass-through, EV pickup demand (Delhi-NCR EV-only rule from January), Iveco synergies.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results, press release and earnings call (as reported on results day), post-results broker targets reported on 26-Oct, and the 26-Oct closing price (Screener.in daily series). Iveco tender results (after 26-Oct) are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TMCV Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est vol ${est.vol} rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgE(0)}/${chgE(1)}/${chgE(2)}%`);
