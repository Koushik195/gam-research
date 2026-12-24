// Inox Wind report, part 5: street view and valuation (multiple derivation, sensitivities). Scenario, DCF and peer tables in part5v.js.
const X = require('./INOXWIND.ctx');
const { streetBlocks } = require('./valuation-blend');
const { SYM, D, F, V, A, n0, n1, n2, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNW, OWN24, OWN23, PX25, NPRE, OWN12, OWNPOST, OWNPRE, byFY, fwdNow, trailPe, P, drS, SET, RE_SUB, sectorS, sector5, sectorEvS, subsets, k, MULT, ALT, altTp, epsSep, EVS, evMULT, DCFALT, mv, rating, ST, medTp, nBuy, nHold, nSell, sd, epsCagr, stMults, stMult, latest } = X;
const peMult = MULT.base, evMult = evMULT.base, dcfV = Math.round(mv('dcf').value);
const up = t => pc((t / price - 1) * 100);
const nm = s => ({ SUZLON: 'Suzlon', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', BHEL: 'BHEL', KEC: 'KEC International', INOXWIND: 'Inox Wind', WAAREEENER: 'Waaree Energies', PREMIERENE: 'Premier Energies', ENRIN: 'Siemens Energy India' }[s] || s);
const rr = (dr, s) => `${nm(s)} ${pc1(dr[s])}`;
const f3 = v => (1 + v / 100).toFixed(3);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `Brokers: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}, and the latest updates were cuts`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Earlier calls', head: ['Broker', 'Date', 'View'], wide: [2], rows: D.street.older.map(([w, d, t]) => [w, sd(d), rup(t)]), source: 'Broker notes and press reports' } },
    { exhibit: { type: 'table', title: 'Criticisms we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Company filings, calls and broker notes to 30-Sep-2026; GAM Research' } },
  ],
};

const row = (t, how, key) => [t, how, `${ALT[key]}x`, n0(altTp[key]), up(altTp[key])];
const sensRows = [
  ['**Base (house rule): own median since April 2025 (first full profitable year complete) × sector move over the same period**', `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  row('Own median on all usable dates since 2021 × sector move over five years', `${n1(FM.median)}x × ${f3(sector5)}`, 'five'),
  row('Own median from April 2023 (first dates looking ahead to a profitable year) × same-period move', `${n1(OWN23.med)}x × ${f3(subsets.w23)}`, 'w23'),
  row('Own median from April 2024 × same-period move', `${n1(OWN24.med)}x × ${f3(subsets.w24)}`, 'w24'),
  row('**Own median over the last 12 months**', `${n1(OWN12.med)}x × ${f3(subsets.r12)}`, 'r12'),
  row('**Own median since the guidance reset (20-Feb-2026)**', `${n1(OWNPOST.med)}x × ${f3(subsets.post)}`, 'post'),
  row('Own median on every weekly price', `${n1(OWNW.med)}x × ${k.toFixed(3)}`, 'weekly'),
  row('Own median on EPS before one-off gains (no effect: the window uses only FY27-28E EPS)', `${n1(OWNPRE.med)}x × ${k.toFixed(3)}`, 'pre'),
  row('Sector move: CG Power and Thermax only', `${n1(OWN.med)}x × ${f3(subsets.electrical)}`, 'electrical'),
  row('Sector move: the other four capital-goods names only', `${n1(OWN.med)}x × ${f3(subsets.capgoods)}`, 'capgoods'),
  row('Sector move: including the excluded electrical names', `${n1(OWN.med)}x × ${f3(subsets.withExcl)}`, 'withExcl'),
  row('**Sector move: Suzlon, Waaree and Premier only**', `${n1(OWN.med)}x × ${f3(subsets.re)}`, 'reSub'),
  row('No sector move', `${n1(OWN.med)}x`, 'noMove'),
  row(`**Brokers' middle multiple (${Math.min(...stMults)}-${Math.max(...stMults)}x FY28E) on our EPS**`, '', 'street'),
];

const core = streetBlocks(SYM, {
  rating,
  streetIntro: 'All six brokers value Inox Wind on **P/E of FY28E earnings**, at 19-20x where they say. JM Financial and Nuvama value the service arm separately. We therefore use P/E too, on earnings for the 12 months to September 2028 (half FY28E, half FY29E). The "At our EPS" column puts each broker\'s multiple on our lower EPS.',
  street: ST.map(s => [`${s.broker} (${sd(s.date)})`, s.rating || 'n.r.', s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
  ourThesis: 'Rule-based target; we would not rely on it until deliveries and cash collection improve',
  streetSource: rup(D.street.src),
  derivationTitle: `How the rule gets to ${peMult}x, and why we distrust it`,
  derivationIntro: `We derive every target multiple the same way: the stock's own median forward P/E, adjusted for how far its sector has moved. Inox Wind made losses in every year from FY18 to FY24, so older multiples tell us little. Under our turnaround rule the history starts once the first full year of profit is complete: FY25, so 1 April 2025. The sector move is measured over the same period. Growth, peers and returns are checks and do not change the multiple.`,
  derivation: [
    ['1. Its own history', `Forward P/E since 1-Apr-2025: median ${n1(OWN.med)}x, middle half of readings ${n1(OWN.p25)}-${n1(OWN.p75)}x (${OWN.n} readings). By the year being looked at: FY27E ${n1(byFY(2027).med)}x, FY28E ${n1(byFY(2028).med)}x`, `Starting point: ${n1(OWN.med)}x`],
    ['2. Sector move, same period', `Peers' P/E on ${ASOF_TXT} against their own medians since April 2025: ${SET.map(s => rr(drS, s)).join(', ')}. Median ${pc1(sectorS)} (five-year ${pc1(sector5)})`, `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
    ['3. Growth (check)', `EPS grows ~${Math.round(epsCagr)}% a year from FY26 to FY29E`, `${peMult}x is ${n1(peMult / epsCagr)} times growth: expensive`],
    ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${nm(s)} ${n1(P[s].pe)}x`).join(', ')}; Suzlon ${n1(P.SUZLON.pe)}x; Inox Wind ${n1(trailPe)}x`, `Suzlon, the stronger company, trades at far less than ${peMult}x`],
    ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 and {{F.roe.1|pct}} in FY28E, against a ${n1(V.ke)}% cost of equity`, 'Returns below the cost of equity do not justify a high multiple'],
  ],
  derivationSource: `Screener.in (prices, EPS and P/E to ${ASOF_TXT}); the peer set used for BHEL and Suzlon; GAM Research`,
  crossNote: `**The cross-checks disagree with each other.** EV/EBITDA gives ₹${n0(mv('ev').value)}, using ${evMult}x: the stock's own ${n1(EVS.med)}x median since April 2025 times the sector's ${pc1(sectorEvS)} move. It shares the P/E method's weakness, because it divides the same 2025 prices by our own forecasts. The cash-flow valuation (DCF) gives about ₹${dcfV}: if each extra rupee of sales keeps tying up 85 paise, the business never earns enough cash to repay its debt and reward shareholders. If working capital fell to 60% of extra sales the DCF would be ₹${n0(DCFALT.w60)}, at 40% ₹${n0(DCFALT.w40)} and at 25% ₹${n0(DCFALT.w25)}. Even then it is below today's ₹${n2(price)}. The bull and bear cases hardly move the DCF, because faster growth also uses more cash.`,
});
const FW = X.fwd.filter(x => x[0] >= '2023-04-01');
const coreBlocks = [
  ...core,
  { exhibit: { type: 'line', title: `The stock has fallen from 94x forward earnings to ${n1(fwdNow)}x`, unit: 'Price ÷ next full-year EPS (x)', x: FW.map(x => x[0]), series: [{ name: 'Forward P/E', values: FW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: peMult, text: `Rule: ${peMult}x`, color: '#cf8f1f' }, { v: OWNPOST.med, text: `Since Feb-2026: ${n1(OWNPOST.med)}x` }], source: 'Screener.in prices (every fifth week) and EPS to owners; GAM estimates FY27-28E. The rule uses readings from April 2025 only.' } },
  { exhibit: { type: 'table', title: 'What else the multiple could be (the base follows the rule; everything else is for information)', head: ['Approach', 'Sum', 'Multiple', 'Target (₹)', 'vs price'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series' } },
  { callout: `**Why the median misleads here.** There are three problems. First, in April-December 2025 the stock cost ₹${n0(PX25.min)}-${n0(PX25.max)}. Our calculation divides those prices by our FY27E EPS of ₹${n2(F.eps[0])}. Brokers have cut their forecasts since then (Nuvama lowered FY27E EPS by a third in June 2026) and ours are lower still, so buyers in 2025 probably thought they were paying a much lower multiple than the one we measure. Second, the history is short: 18 months and ${OWN.n} readings, ${NPRE} of them from before the February 2026 guidance reset. Third, every reading uses our own forecast, not a reported profit. If we cut all our EPS forecasts by the same percentage, the multiple would rise and the target would hardly change. So the target mostly reflects 2025 share prices plus the growth we forecast after FY27. **This is a break in the stock's own history.** Our rule is to publish on the standard method and say so. The last 12 months point to ₹${n0(altTp.r12)} (${up(altTp.r12)}), the period since the reset to ₹${n0(altTp.post)} (${up(altTp.post)}), wind and solar equipment peers to ₹${n0(altTp.reSub)} (${up(altTp.reSub)}), and the brokers' multiple to ₹${n0(altTp.street)} (${up(altTp.street)}, a HOLD). We find the ₹${n0(altTp.street)}-${n0(altTp.r12)} range more believable than ₹${n0(V.tp)}.` },
];

module.exports = { street, nm, up, sensRows, coreBlocks };
module.exports.valuation = require('./INOXWIND.part5v')(module.exports);
