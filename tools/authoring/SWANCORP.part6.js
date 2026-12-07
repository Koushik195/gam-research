// Swan Corp report, part B-6: valuation (no street method; holding-company SOTP, discount derived from Swan's own
// history since SDHI traded again, regime break flagged, SDHI price sensitivity, P/B cross-check, scenarios, peers).
const X = require('./SWANCORP.ctx');
const { M, F, V, AS, n0, n1, price, shReal, P, VP, ps, mv, now, hist, derived, medAll, medPost, lngHaircut, ltvBase, tpAt, pbFm, PEERS, SHIP, sdhiAtPeers, shipEvSalesMed, rating, ASOF_TXT, Hd, pSdhi } = X;

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const qlab = d => `${MON[+d.slice(5, 7) - 1]}-${d.slice(2, 4)}`;
const pctv = v => `${v >= 0 ? '+' : ''}${Math.round(v)}%`;
const r10 = v => Math.round(v / 10) * 10;
const pb = mv('pb'), so = mv('sotp');
const partRows = P.map((p, i) => [`**${p.name}**`, `{{dcf.parts.${i}.value|num}}`, `{{dcf.parts.${i}.perShare|num}}`, VP[i].metricLabel.replace(/Rs(?=[0-9])/g, '₹')]);
const discRows = hist.map(r => [qlab(r.d), n1(r.swan), n0(r.mcap), n1(r.sdhi), n0(r.sdhiV), n0(r.loanV), n0(r.verV), n0(r.rest), n0(r.ltv), `${n1(r.disc)}%`]);
// Weekly discounts since the SDHI OFS (Mar-2026 book), and the window since SDHI became over half of look-through value.
const sc = s => JSON.parse(X.fs.readFileSync(X.path.join(__dirname, '..', '..', 'data', 'raw', s, 'screener.json'), 'utf8')).charts.price.Price;
const at = (ser, d) => { const v = ser.filter(x => x[0] <= d); return v[v.length - 1][1]; };
const VER = JSON.parse(X.fs.readFileSync(X.path.join(__dirname, '..', '..', 'data', 'raw', 'SWANCORP', 'research', 'veritas-price.json'), 'utf8')).weekly;
const sw = sc('SWANCORP'), sd = sc('SWANDEF');
const weekly = sw.filter(x => x[0] >= '2026-03-20' && x[0] <= '2026-09-25').map(([d, p]) => Hd.row('2026-03-31', p, at(sd, d), at(VER, d)).disc);
const medWeekly = Hd.med(weekly), medDec = Hd.med(hist.filter(r => r.d >= '2025-12-31').map(r => r.disc));
const sens = [
  [`Full window since SDHI traded again (Mar-25 to Jun-26, six quarter-ends): the rule read literally`, medAll],
  [`Since SDHI became over half of look-through value (Dec-25 to Jun-26)`, medDec],
  [`Weekly closes since the OFS (20-Mar-2026 to 25-Sep-2026, ${weekly.length} points)`, medWeekly],
  ['**Base: quarter-ends since the OFS (Mar-26, Jun-26)**', derived.base],
  ['20%: house convention for listed stakes inside an operating company (bull)', 20],
  [`Level on ${ASOF_TXT} (bear, before the LNG write-down)`, now.disc],
].map(([k, d]) => [k, `${n1(d)}%`, `₹${n0(r10(tpAt(d)))}`, pctv((r10(tpAt(d)) / price - 1) * 100)]);
const sdhiPx = [1000, 1895, now.sdhi, 3500];
const ltvAt = px => ltvBase - now.sdhiV + px * Hd.SDS * now.stake;
const grid = [20, derived.base, 40, derived.bear].map(d => [`${d}%`, ...sdhiPx.map(px => n0(r10(ltvAt(px) * (1 - d / 100) / shReal)))]);
const pbS = pbFm.series;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: look-through value less a ${derived.base}% holding-company discount gives {{dcf.tp|inr}}`,
  blocks: [
    { h: 'No street method to follow, so we use the house holding-company method' },
    { p: `No broker covered Swan on ${ASOF_TXT}, so there is no street method to copy. We value it as a **holding company** because that is what it is in substance: the listed parent is a ₹216 cr textile business, and its 89% of SDHI alone (₹${n0(now.sdhiV)} cr) was worth ${Math.round(now.sdhiV / X.mcap * 100)}% of Swan's own market value. Listed stakes are at market; the loan to SDHI and every other business at attributable book (March 2026, the last audited balance sheet); then one discount for the fact that Swan's shareholders own these assets through a promoter-controlled company that pays almost no dividend (PLAYBOOK §4; the GODREJIND and GRASIM pattern). P/E is meaningless (losses forecast) and a DCF of a group made of a listed yard, a trading book and an idle terminal adds nothing the parts do not.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Value (₹ cr)', '₹ / share', 'Basis'], wide: [3], rows: [
      ...partRows,
      { hl: true, cells: ['**Equity value / target (rounded)**', '**{{dcf.equity|num}}**', '**{{dcf.tp|num}}**', 'vs price ₹{{P.last|num}}: {{dcf.upside|chg}}'] },
    ], source: 'GAM Research; NSE close (SDHI) and last BSE weekly close (Veritas) before 30-Sep-2026; AR FY26; SDHI AR FY26' } },
    { h: 'The holding-company discount, from Swan\'s own history' },
    { p: `At every quarter-end since SDHI's shares traded again (Jan-2025) we compare Swan's market value with its look-through value on the same conventions: SDHI and Veritas at that day's price, Hazel's loan at book, everything else at attributable book (straight-line between the audited March 2025 and March 2026 balance sheets). Six quarter-ends are available.` },
    { exhibit: { type: 'table', title: 'Swan\'s discount to look-through value at each quarter-end (₹ crore)', head: ['Quarter-end', 'Swan (₹)', 'Swan market value', 'SDHI (₹)', 'SDHI stake', 'Loan to SDHI', 'Veritas stake', 'Other at book', 'Look-through value', 'Discount'], rows: [
      ...discRows,
      { hl: true, cells: [`**${ASOF_TXT}**`, `**${n1(price)}**`, `**${n0(now.mcap)}**`, `**${n1(now.sdhi)}**`, `**${n0(now.sdhiV)}**`, `**${n0(now.loanV)}**`, `**${n0(now.verV)}**`, `**${n0(now.rest)}**`, `**${n0(now.ltv)}**`, `**${n1(now.disc)}%**`] },
    ], source: 'Screener.in weekly closes (last on or before each quarter-end), NSE closes on 30-Sep-2026, AR FY25-26, SDHI AR FY26, GAM Research; negative = premium' } },
    { p: `**A regime break, flagged.** Read literally, the rule gives the median of all six quarter-ends: **${n1(medAll)}%, a premium**. That number is an artefact: in 2025 SDHI was a ₹40-600 stock worth 7-34% of Swan's look-through value, and Swan traded on hopes for the LNG terminal and the yard, not on SDHI's price. SDHI then rose ~30x while Swan fell, and the discount swung from a 106% premium to a ${n1(now.disc)}% discount. Applying a premium to a holding company would value SDHI's thin-float price at more than market, which we will not do. Following the GODREJIND precedent (base = the median of the regime that applies today), our **base is the median since SDHI's March-2026 OFS, ${derived.base}%**: from then SDHI's price had been tested by an institutional sale (~₹1,895 a share), its float had doubled to ~10%, and SDHI was ~60-70% of look-through value. The bull case uses 20%, the house convention for listed stakes inside an operating group; the bear case keeps the ${ASOF_TXT} level (${derived.bear}%) and halves Swan's share of the LNG terminal (−₹${n0(lngHaircut)} cr). GAM Research may want to review this window choice.` },
    { exhibit: { type: 'table', title: 'What each discount window implies (base-case parts)', head: ['Discount basis', 'Discount', 'Target', 'vs price'], wide: [0], rows: sens, source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: 'Discount to look-through value since Mar-2025', unit: 'Discount (%; negative = premium)', x: [...hist.map(r => qlab(r.d)), 'Sep-26'], series: [{ name: 'Discount', values: [...hist.map(r => Math.round(r.disc * 10) / 10), Math.round(now.disc * 10) / 10], fmt: 'pct' }], labels: 'all', min: -120, max: 60, lines: [{ v: derived.base, text: `Base ${derived.base}%`, color: '#cf8f1f' }, { v: derived.bull, text: 'Bull 20%' }], source: 'GAM Research (method above)' },
      { type: 'hbar', title: 'Target at each discount (base-case parts)', unit: '₹ per share', x: ['20% (bull)', `${derived.base}% (base)`, `${n1(medWeekly)}% (weekly since OFS)`, `${derived.bear}% (30-Sep level)`], series: [{ name: 'Target', values: [20, derived.base, medWeekly, derived.bear].map(d => r10(tpAt(d))), fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
    ] },
    { h: 'The bigger risk: SDHI\'s own price' },
    { p: `${Math.round(now.sdhiShare)}% of look-through value is SDHI at ₹${n0(now.sdhi)}. If SDHI were valued like the listed defence yards (median ${n1(shipEvSalesMed)}x EV/sales on our FY28E shipyard revenue of {{F.seg.ship.revenue.1|num}} cr, less its ₹2,725 cr of debt), Swan's stake would be worth ~₹${n0(sdhiAtPeers)} cr instead of ₹${n0(now.sdhiV)} cr and our target would fall to ~₹${n0(r10((ltvBase - now.sdhiV + sdhiAtPeers) * (1 - derived.base / 100) / shReal))}. We keep the market price (house rule for listed stakes) but this is the main reason the discount is wide.` },
    { exhibit: { type: 'table', title: 'Target (₹/share): holding-company discount down the side, SDHI share price across', head: ['Discount \\ SDHI price', '₹1,000', '₹1,895 (Mar-26 OFS)', `₹${n0(now.sdhi)} (30-Sep-2026)`, '₹3,500'], rows: grid, source: 'GAM Research; other parts at base' } },
    { h: 'Cross-check (shown, not used in the target)' },
    { pair: [
      { type: 'line', title: `Forward P/B since Apr-2021: median ${pbFm.median}x`, unit: 'Price ÷ next full-year book value per share (x)', x: pbS.map(x => x[0]), series: [{ name: 'Forward P/B', values: pbS.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: pbFm.median, text: `Median ${pbFm.median}x` }], source: 'Screener.in prices; book value actuals, GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Target and cross-check vs the share price', unit: '₹ per share (base case)', x: ['Sum of the parts (target)', 'P/B cross-check', 'Look-through value, no discount', 'Share price'], series: [{ name: 'Value', values: [Math.round(so.value), Math.round(pb.value), Math.round(ltvBase / shReal), price], fmt: 'inr' }], labels: 'all', highlight: 'Sum of the parts (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-check', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts**', '**Target**', 'Stakes at market; loan and other businesses at book; less discount', `Discount ${derived.base}% (bull ${derived.bull}%, bear ${derived.bear}%)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/B on consolidated book', 'Cross-check', `Sep-28E book ₹${n0(pb.metric)}`, `${pb.mult}x (bull ${pb.multiple.bull}x, bear ${pb.multiple.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**Why the cross-check is close but not reassuring.** Swan's own forward P/B median since Apr-2021 is ${pbFm.median}x (range ${pbFm.min}-${pbFm.max}x); on Sep-28E book of ₹${n0(pb.metric)} a share it gives ₹${n0(pb.value)}. But the book holds the shipyard at its acquisition value, not SDHI's price, and an idle LNG terminal at cost, and the 2021-24 P/B was earned before the QIP and the FSRU sale. We show it only to say that the SOTP is not out of line with how the market has valued Swan's book.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '{{as.scenarios.bull.narrative}}'],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `SDHI at ₹${n0(now.sdhi)} and Veritas at market; other businesses at Mar-26 book; discount ${derived.base}% (median since the SDHI OFS).`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', '{{as.scenarios.bear.narrative}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed companies for context', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'ROE'], rows: [...SHIP, 'PETRONET', 'SWANDEF', 'SWANCORP'].map(s => [PEERS[s].name.replace(/ Ltd$/, ''), n0(PEERS[s].mcapCr), n0(PEERS[s].revenue), PEERS[s].ebitdaMargin + '%', PEERS[s].evEbitda > 0 ? n1(PEERS[s].evEbitda) : 'n.m.', PEERS[s].pe > 0 && PEERS[s].pe < 200 ? n1(PEERS[s].pe) : 'n.m.', PEERS[s].roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Not used to set the target; the B50 specialty-chemicals set is not comparable (Swan's 'chemicals' revenue is petroleum trading)` } },
  ],
};

module.exports = { valuation };
