// HFCL report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple derived from the stock's own one-year-
// forward P/E since Apr-2021 and the five-year move of the widened telecom-equipment + cables peer set). Cross-checks,
// scenarios, DCF and peers are in HFCL.part5b.js.
const X = require('./HFCL.ctx');
const { D, n0, n1, n2, pc, pc1, price, OWN, OWNW, OWNB, OWN12, OWNPRE, FM, byFY, sector, subsets, k, dr5, med5, P, USED, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, rating, ST, medTp, ASOF_TXT, trailPe, medOf, epsRep } = X;
const B5 = require('./HFCL.part5b');
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const drTxt = s => `${shortName(s)} ${pc1(dr5[s])} (${n1(P[s].pe)}x vs ${n1(med5[s])}x)`;
const peerPe = medOf(USED.map(s => P[s].pe));
const fyRow = [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ');
const cur = ST.filter(s => s.current);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two Buys standing on 30-Sep; median target ₹${n0(medTp)}`,
  blocks: [
    { p: `Coverage is thin. Two brokers had a view standing on ${ASOF_TXT} that post-dates the FY26 results: Arihant Capital (Buy, ₹289, 24-Jul-2026; SOTP on FY29E EV/EBITDA: 15x telecom products, 8x turnkey, 20x defence, less the 49% Defsys/Spiral minority) and Deven Choksey (Buy, ₹362, 20-Jul-2026, reiterated 23-Jul; method not visible to us). The median is ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Geojit's ₹150 (28-Apr-2026) was reached within weeks; Arihant's own ₹227 (4-May-2026) is superseded. We found no other dated broker targets standing on 30-Sep-2026. On Arihant's EPS the stock trades at ${n1(price / 7.4)}x FY28E and ${n1(price / 10.1)}x FY29E.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(r => [rup(r)]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const derivation = [
  ['1. Window', 'Apr-2021 to 30-Sep-2026 (house window; no listing or demerger since)', 'Five and a half years'],
  ['2. Own forward P/E', `Price ÷ next full-year EPS on the house sampling (${OWN.n} points): median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x; every weekly close ${n1(OWNW.med)}x`, `**Starting point: ${n1(OWN.med)}x**`],
  ['3. Trough years', `None. The closest call is FY25: EPS ₹${n2(epsRep[2025])} against half of FY24's ₹${n2(epsRep[2024])} (₹${n2(epsRep[2024] / 2)}), so it stays in. House forwardMedian ${n1(FM.median)}x, trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}`, 'No exclusions'],
  ['4. Turnaround or regime break?', `EPS was positive throughout (₹1.2-2.3 in FY21-26), so this is not a turnaround under the 24-Nov rule. But earnings broke upward in FY26-27 (to ₹6-9) and the stock re-rated from April-2026: a regime break. By fiscal year: ${fyRow}. The FY24-25 windows (~56x) sit on depressed EPS; the FY26 window (~12x) prices pre-break shares on post-break EPS. 1-Dec decision: publish on the rule, show the post-break window`, 'Flag; see sensitivities'],
  ['5. One-offs (§4)', 'No material exceptional items in FY22-FY26 (Screener: −₹2 cr in FY26)', 'Reported EPS used'],
  ['6. Sector move (five-year)', `Telecom-equipment and fibre peers have no usable five-year history except Vindhya Telelinks (${EXCL.map(s => `${shortName(s)}: ${rup(D.peers.excluded[s].split(':')[0])}`).join('; ')}), so the set is widened to the cable makers brokers group HFCL with: ${USED.map(drTxt).join('; ')}; median ${pc1(sector)}`, `× ${k.toFixed(3)}`],
  ['7. Growth vs the street', `Arihant's ₹289 implies ~${n1(289 / ((7.4 + 10.1) / 2))}x Sep-28E on its own EPS (EPS ₹5.3 / 7.4 / 10.1 for FY27-29E); Deven Choksey's ₹362 is ${n1(362 / epsSep.base)}x ours`, 'No adjustment (§7c); see sensitivities'],
  ['8. Peers', `Used peers' median trailing P/E ${n1(peerPe)}x; HFCL ${n1(trailPe)}x on trailing EPS (₹${n2(X.trailEps)}, to owners)`, 'HFCL already above the cable makers on trailing earnings'],
  ['9. Returns', 'ROE 7.3% in FY26 (Screener); {{F.roe.1|pct}} forecast for FY28E vs a 13.7% cost of equity', 'No premium added (§7c)'],
  ['10. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}**`],
  ['11. Bull / bear', `Bull: the higher of the base and the own median (the sector move is positive, so ${MULT.bull}x) on bull EPS. Bear: 25th-percentile forward P/E with the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x`,
  blocks: [
    { h: 'How the street values HFCL' },
    { p: 'We use P/E on the earnings the market will look at in September 2027 (Sep-28E: half FY28E, half FY29E), the yardstick most notes on the stock quote (Arihant also publishes one-year-forward P/E bands); Arihant\'s own SOTP on EV/EBITDA is reflected in our EV/EBITDA cross-check.' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...cur.map(s => [`${s.broker} (${sd(s.date)})`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      ...ST.filter(s => !s.current).map(s => [`${s.broker} (${sd(s.date)}, superseded or stale)`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', 'Fibre up-cycle priced at the stock\'s own median multiple; margins faded; governance and cash discount left to the rating flags'] },
    ], source: 'Arihant Capital reports read (24-Jul and 4-May-2026); Deven Choksey and Geojit from Trendlyne listings (method not visible). n.d. = not disclosed.' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: derivation, source: `Screener.in weekly prices and EPS to ${ASOF_TXT}; peers' weekly P/E from Screener.in scaled to the 30-Sep close; GAM estimates for FY27-29E EPS` } },
    { callout: `**Regime-break flag (house rule: publish on the rule as written, show the post-break window).** HFCL's earnings and multiple both broke in 2026. Before, the market paid ~31-33x (FY22-23) and ~56x (FY24-25, when EPS fell to ₹1.2-2.0); during FY26 the stock sat at ~12x the earnings that were about to arrive; since April-2026 it has traded at ${n1(OWNB.min)}-${n1(OWNB.max)}x (median ${n1(OWNB.med)}x). The five-and-a-half-year median (${n1(OWN.med)}x) mixes these regimes. On the post-break window alone (since 1-Apr-2026, every weekly close) with the peers' move over the same six months (${pc1(subsets.usedBreak)}), the method gives ${ALT.postBreak}x and ~₹${n0(tpAt(ALT.postBreak))}, about today's price. On the last 12 months, ${ALT.last12}x and ~₹${n0(tpAt(ALT.last12))}, because that window is mostly pre-break prices on post-break EPS. We publish the rule's ${MULT.base}x and flag that the post-break market has paid less.` },
    ...B5.blocks,
  ],
};

module.exports = { street, valuation };
