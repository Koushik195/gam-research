// Kirloskar Brothers report, part 3: India (KBL standalone and domestic subsidiaries); international (KBIBV: SPP UK, SPP USA and
// others); moat. Group-company figures from the Q4FY26 / Q1FY27 presentations; forecasts from assumptions.json businessLines.
const X = require('./KIRLOSBROS.ctx');
const { D, BL, n0, n1, SA, SQ, FY26, Q1 } = X;
const YR = ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const line = k => [SA.find(a => a.fy === 'FY25')[k], ...['FY26', 'FY27E', 'FY28E', 'FY29E'].map(y => BL[y][k])];
const gr = (k, y, p) => Math.round((BL[y][k] / BL[p][k] - 1) * 100);
const g3 = k => `+${gr(k, 'FY27E', 'FY26')}% / +${gr(k, 'FY28E', 'FY27E')}% / +${gr(k, 'FY29E', 'FY28E')}%`;
const E = FY26.entities, QE = Q1.entities, QP = Q1.entitiesPrior, OBk = Q1.sectorOB, SRC = 'Q4FY26 and Q1FY27 presentations (group-company tables); GAM estimates FY27-29E';
const yy = (a, p) => `${a >= p ? '+' : ''}${Math.round((a / p - 1) * 100)}%`;
const QK = SQ.filter(q => q.kbl);

const india = {
  id: 'india', nav: 'India', kicker: 'Business 1', title: 'India: a full order book held back by a foundry and slow government payments',
  blocks: [
    { p: `KBL standalone revenue was ₹${n0(E.kbl[0])} cr in FY26 (-2.5%) and ₹${n0(QE.kbl[0])} cr in Q1FY27 (${yy(QE.kbl[0], QP.kbl[0])}). Three things held FY26 back (Q4FY26 call): a long monsoon hurt farm-pump demand in the first half; states were slow to release Jal Jeevan Mission money, and KBL ships water orders only against advances or letters of credit; and an ERP rollout and modernisation at the Kirloskarvadi foundry (one of five) disrupted dispatches of small and medium pumps. The margin still rose (company basis, incl. other income: ${n1(FY26.entitiesFY25.kbl[1] / FY26.entitiesFY25.kbl[0] * 100)}% → ${n1(E.kbl[1] / E.kbl[0] * 100)}%; Q1FY27 ${n1(QE.kbl[1] / QE.kbl[0] * 100)}% vs ${n1(QP.kbl[1] / QP.kbl[0] * 100)}%) on mix and a ~10% price rise since January 2026.` },
    { exhibit: { type: 'table', title: 'Standalone pending orders by sector, Jun-2026 (₹ crore; small pumps excluded)', head: ['Sector', 'Jun-2026'], rows: [...OBk.map(([s, v]) => [s, n0(v)]), { hl: true, cells: ['**Total**', `**${n0(OBk.reduce((s, x) => s + x[1], 0))}**`] }], source: 'Q1FY27 presentation (industry and marine figures as corrected on the call)' } },
    { pair: [
      { type: 'column', title: `KBL standalone: ${g3('kbl')} on our numbers`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'KBL standalone', values: line('kbl'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'line', title: 'KBL standalone EBITDA margin: highest in Q4, lowest in Q1', unit: 'EBITDA incl. other income ÷ revenue (%)', x: QK.map(q => q.q), series: [{ name: 'KBL standalone', values: QK.map(q => q.kblM), fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { callout: `**Our view:** the domestic business is in good shape: pending orders of ₹${n0(Q1.orders.pendingDomestic)} cr (+23%), two-thirds executable this year, and a better margin. We take management's double-digit growth guidance at face value (${g3('kbl')}) because the FY26 constraints were internal and partly fixed; Karad Projects & Motors (₹${n0(E.kpml[0])} cr, ${yy(QE.kpml[0], QP.kpml[0])} in Q1FY27, margin down with the loss-making Kolhapur Steel folded in) grows with it.` },
  ],
};

const international = {
  id: 'international', nav: 'International', kicker: 'Business 2', title: 'Overseas: SPP USA is the bright spot; SPP UK swung the group',
  blocks: [
    { p: `**SPP Pumps UK (₹${n0(FY26.sppUk[0])} cr in FY26).** Fire, water, oil and gas and industrial pumps, plus a high-margin service business for UK industry. EBITDA fell from ₹${n0(FY26.sppUkFY25[1])} cr to ₹${n0(FY26.sppUk[1])} cr in FY26 and to a ₹${n1(-Q1.sppUk[1])} cr loss in Q1FY27 (revenue ${yy(Q1.sppUk[0], Q1.sppUkPrior[0])}), because UK power prices above ₹30 a unit have idled the steel, chemical and glass plants it services; the order book has shifted to lower-margin oil and gas. Management has won a water framework (United Utilities) and expects service work to return from Q2-Q3FY27 (Q4FY26 and Q1FY27 calls).` },
    { p: `**SPP Inc USA (₹${n0(FY26.sppUsa[0])} cr).** Fire and HVAC pump packages; ~25% of US business now comes from data centres, sold as modular systems (a hyperscale package is US$7.5-10 mn). Q1FY27 revenue ${yy(Q1.sppUsa[0], Q1.sppUsaPrior[0])}, EBITDA ₹${n1(Q1.sppUsa[1])} cr (16.0%). A global framework contract with a large data-centre operator was being finalised in Aug-2026. **Others** (Dutch group incl. Rodelta, South Africa, SPP MENA, Thailand) make up the rest of KBIBV's ₹${n0(E.kbibv[0])} cr; the Dutch units had delayed execution in Q1FY27. Overseas pending orders: ₹${n0(Q1.orders.pendingOverseas)} cr (+19%).` },
    { pair: [
      { type: 'column', title: `International (KBIBV): ${g3('kbibv')} on our numbers`, unit: 'Revenue (₹ crore); FY27-29E = GAM', x: YR, series: [{ name: 'KBIBV', values: line('kbibv'), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'EBITDA: SPP UK down, SPP USA up', unit: 'EBITDA incl. other income (₹ crore)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'SPP UK', values: [FY26.sppUkFY25[1], FY26.sppUk[1], Q1.sppUkPrior[1], Q1.sppUk[1]], fmt: 'n1' }, { name: 'SPP USA', values: [FY26.sppUsaFY25[1], FY26.sppUsa[1], Q1.sppUsaPrior[1], Q1.sppUsa[1]], fmt: 'n1' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations (KBIBV group tables)' },
    ] },
    { callout: '**So what:** the international arm is a real franchise (UL/FM fire pumps, US data centres) but a volatile one. We assume growth continues and the margin recovers only part of the way to FY25\'s 12.3% (company basis) by FY29E; a full SPP UK recovery is our bull case.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: range, distribution and engineering credentials; costs are the weak spot',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Strength', 'Evidence'], wide: [2], rows: D.moat, source: 'Q1FY27 presentation and call; Q4FY26 call; Screener.in' } },
    { callout: '**Verdict: a narrow moat.** KBL\'s breadth (farm pumps to nuclear) and engineering record (concrete volute, nuclear, UL/FM fire) are hard to copy, and its cash-or-LC terms show pricing power in India. But a foundry-heavy cost base, a commodity bottom end and acquired overseas units with volatile margins mean returns depend on execution, as FY26 showed.' },
  ],
};

module.exports = { india, international, moat };
