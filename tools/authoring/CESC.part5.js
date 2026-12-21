// CESC report, part 5: the street, and the derivation of the two multiples (P/B for the regulated and thermal
// businesses, EV/EBITDA for renewables) with the per-peer factor tables.
const X = require('./CESC.ctx');
const { D, n0, n1, n2, pc1, price, MULT, HPB, HPB_RR, OWN, OWNRR, FAC, PB5, PBRR, MV5, MVRR, ST, medTp, ASOF_TXT, SET, shortName, fwdPb, trailPb, p05, half, X: MX } = X;
const dt = s => s.split('-').reverse().join('-');
const f3 = f => (1 + f / 100).toFixed(3);
const rrPb = s => PBRR.rows.find(r => r.s === s), mvRow = s => MV5.find(r => r.s === s), rrRow = s => MVRR.find(r => r.s === s);
const rrM = p05(HPB_RR.med * (1 + FAC.pbRR / 100));

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${ST.length} BUYs at ₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))} (median ₹${n0(medTp)}), set when the stock was ₹147-185; every readable method is a sum of the parts`,
  blocks: [
    { p: `${['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven'][ST.length]} brokers had a published target under twelve months old on ${ASOF_TXT}: ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${dt(s.date)})`).join(', ')}. ${D.street.majority} ${D.street.consensusNote} ${D.street.stale}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { callout: '**Where we part company:** we use the street\'s method (book for the regulated and thermal businesses, EV/EBITDA for renewables) but not its multiples. The street pays 1.5-2.7x for regulated equity it estimates itself; we pay what CESC\'s own book has fetched over five years, adjusted for how the sector has moved. And we value renewables on what they earn in Sep-28E, less their project debt and with the group\'s money in them taken out of book, instead of on FY29E EBITDA with only part of the debt still to come: the street\'s renewables values are ₹44-56 a share; ours is ₹' + Math.round(X.reEq / X.shares) + '.' },
  ],
};

const deriv = [
  { h: 'How the street values CESC' },
  { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [5, 7], rows: [
    ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
    { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${X.rating}**`, '**{{dcf.tp|num}}**', '**SOTP**', `**${MULT.pb.base}x book; renewables ${MULT.ev.base}x EBITDA**`, '**Sep-28E**', 'Street method; the multiples CESC has earned since 2021; renewables on Sep-28E EBITDA net of their debt'] },
  ], source: 'Broker PDFs (Prabhudas Lilladher, ICICI Securities, HDFC Securities) and press coverage and the Investing.com consensus page (JM Financial, Nuvama, BNP Paribas Exane) as cited in deep.json' } },
  { h: `Our multiples: ${MULT.pb.base}x book and ${MULT.ev.base}x EBITDA, and why` },
  { p: `**Method:** the street's sum of the parts. **Parts and rules:** no part of CESC has a listed history of its own, so each part takes CESC's own one-year-forward median on the metric the street uses for it, × the sector factor (house rule; the street does not clearly do otherwise: its multiples are its own estimates of regulated equity and range 1.5-2.7x). Kolkata, the thermal plants and the other distribution areas: P/B on Sep-28E owners' book less the renewables' share of it (Sep-27E). Renewables: EV/EBITDA on Sep-28E EBITDA, less their project debt at Sep-27E. **Window:** since 1-Apr-2021. No forward year is a trough (book never falls; operating EBITDA's low, FY23, was 69% of the prior best) and there is no turnaround (EPS ₹10-11.6 throughout). **Regime break:** P/B re-rated between Oct-2023 and Jan-2024, from ~0.9x to 1.6-1.9x forward book, as Purvah was set up. Under the 1-Dec rule the five-year window stands and the post-break window is a flagged sensitivity: ${n2(HPB_RR.med)}x × the peers' same-window move (${pc1(FAC.pbRR)}) = ${rrM}x. EV/EBITDA shows no break. **Measure:** P/B = price ÷ the next full year's book per share (owners; actuals, then our forecasts) at every fifth weekly close (house points); EV/EBITDA = (market value + borrowings + minorities − cash − investments at the latest published March balance sheet) ÷ next year's Screener operating EBITDA at every weekly close, with the ReNew SPVs left out until they sit in a published balance sheet.` },
  { exhibit: { type: 'table', title: 'Deriving the multiples (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'P/B (Kolkata, thermal, distribution)', 'EV/EBITDA (renewables)'], wide: [1, 2], rows: [
    ['1. Own history since Apr-2021', `Forward P/B, ${HPB.n} house points: median ${n2(HPB.med)}x (25th-75th ${n2(HPB.p25)}-${n2(HPB.p75)}x; range ${n2(HPB.min)}-${n2(HPB.max)}x). By year: ${MX.byFy.map(r => `${r[0]} ${n2(r[1])}x`).join(', ')}`, `Forward EV/EBITDA, ${OWN.n} weekly closes: median ${n1(OWN.med)}x (25th-75th ${n1(OWN.p25)}-${n1(OWN.p75)}x). By year: ${MX.evByFy.map(r => `${r.fy} ${n1(r.med)}x`).join(', ')}`],
    ['2. Sector factor (five years, nine peers)', `P/B on exact book: median move ${pc1(FAC.pb)} (table below)`, `EV/EBITDA: median move ${pc1(FAC.ev)} (sector-factor.js gives the same; P/E ${pc1(FAC.pe)})`],
    ['3. Result', `${n2(HPB.med)}x × ${f3(FAC.pb)} = ${n2(HPB.med * (1 + FAC.pb / 100))}x → **${MULT.pb.base}x** (nearest 0.05x)`, `${n1(OWN.med)}x × ${f3(FAC.ev)} = ${n1(OWN.med * (1 + FAC.ev / 100))}x → **${MULT.ev.base}x** (nearest half-turn)`],
    ['4. Bull / bear (75th / 25th × factor)', `${MULT.pb.bull}x / ${MULT.pb.bear}x`, `${MULT.ev.bull}x / ${MULT.ev.bear}x`],
    ['5. After the re-rating (from 1-Jan-2024; sensitivity)', `${n2(HPB_RR.med)}x × ${f3(FAC.pbRR)} → ${rrM}x (FLAG)`, `${n1(OWNRR.med)}x × ${f3(FAC.evRR)} → ${half(OWNRR.med * (1 + FAC.evRR / 100))}x`],
    ['6. Where the stock trades', `${n2(fwdPb)}x FY28E book; ${n2(trailPb)}x Mar-26 book`, `${n1(MX.fwdEvNow)}x FY28E EBITDA (whole company, ex-ReNew)`],
    ['7. Street multiples', 'PL 1.9x standalone, 1.5-2.0x subsidiaries; HDFC 1.5-2.5x regulated equity; I-Sec 2.7x (DCF)', 'I-Sec 8.5x, PL 10x FY29E (discounted), HDFC 13x'],
  ], source: `Screener.in prices, book values and balance sheets to ${ASOF_TXT}; GAM FY27-29E` } },
  { exhibit: { type: 'table', title: 'Sector factors: the nine other Power names (CESC excluded)', head: ['Peer', 'Book/share (₹, exact)', 'P/B now', 'P/B five-year median', 'P/B move', 'P/B move since Jan-2024', 'EV/EBITDA now', 'EV/EBITDA five-year median', 'EV/EBITDA move', 'P/E move'], rows: [
    ...SET.map(s => { const r = PB5.rows.find(x => x.s === s), a = mvRow(s); return [shortName(s), n2(r.bv), n2(r.cur), n2(r.med), pc1(r.move), pc1(rrPb(s).move), n1(a.ev), n1(a.medEv), pc1(a.mvEv), pc1(a.mvPe)]; }),
    { hl: true, cells: ['**Median of nine**', '', '', '', `**${pc1(FAC.pb)}**`, `**${pc1(FAC.pbRR)}**`, '', '', `**${pc1(FAC.ev)}**`, `**${pc1(FAC.pe)}**`] },
  ], source: `NSE close 30-Sep-2026 ÷ Screener.in's exact "Book value" series (P/B, weekly since 30-Sep-2021, NHPC.mult.js method); Screener EV/EBITDA and P/E charts (positive values). CESC's own P/B move: ${pc1(MX.OWNPB.move)} (not used). Nava's +60% is an outlier; the median is not moved by it.` } },
];

module.exports = { street, deriv, rrM };
