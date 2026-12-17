// ABFRL report, part 3: the four businesses (Pantaloons, Ethnic, TMRW, Luxury) and the moat scorecard.
const X = require('./ABFRL.ctx');
const { C, D, F, n0, n1, SQ, sa, sq, seg, Q1, TMRW_ADJ, tmrwPath } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const s25 = sa('FY25'), s26 = sa('FY26'), q1 = sq('Q1FY27'), q1a = sq('Q1FY26');
const G = C.guidance, B = C.business;
const gr = (a, c) => `${a >= c ? '+' : '−'}${n1(Math.abs(a / c - 1) * 100)}%`;
const mg = (e, r) => n1(e / r * 100).replace('-', '−') + '%';
const neg = v => (v < 0 ? '−' : '') + n0(Math.abs(v));
const quote = i => 'Management\'s guidance: ' + rs(G[i].text.replace(/^[A-Za-z ]+: /, '')).replace(/\.$/, '');
const row = (name, k) => [name, neg(s25[k]), neg(s26[k]), neg(q1a[k]), neg(q1[k])];
const mrow = (k) => ['margin', mg(s25[k + 'Ebitda'], s25[k + 'Rev']), mg(s26[k + 'Ebitda'], s26[k + 'Rev']), mg(q1a[k + 'Ebitda'], q1a[k + 'Rev']), mg(q1[k + 'Ebitda'], q1[k + 'Rev'])];
const QX = SQ.map(q => q.q);

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: `Pantaloons earns the money (${mg(s26.pantEbitda, s26.pantRev)} margin); ethnic wear has turned (${mg(s25.ethEbitda, s25.ethRev)} to ${mg(s26.ethEbitda, s26.ethRev)}); TMRW still loses ₹${n0(-s26.tmrwEbitda)} cr a year`,
  blocks: [
    { h: 'Pantaloons segment: Pantaloons department stores and the OWND value format' },
    { p: `Revenue ₹${n0(s26.pantRev)} cr in FY26 (${gr(s26.pantRev, s25.pantRev)}), EBITDA ₹${n0(s26.pantEbitda)} cr (${mg(s26.pantEbitda, s26.pantRev)}; ${mg(s25.pantEbitda, s25.pantRev)} in FY25). Pantaloons' like-to-like growth was ${s26.pantLtl}% in FY26 and ${Q1.ltlPantaloons}% in Q1FY27, when segment revenue grew ${gr(q1.pantRev, q1a.pantRev)} with OWND up ${Q1.owndGrowth}%. ${quote(2)} (Q1FY27 call). The network has shrunk slightly (${B.stores.pantaloonsStoresJun25} to ${B.stores.pantaloonsStoresJun26} stores in a year), and management says raw-material inflation of ~4% has been only half passed on, with the pressure landing in Q2 and Q3.` },
    { h: 'Ethnic: designer-led brands, TCNS, Tasva and Jaypore' },
    { p: `Revenue ₹${n0(s26.ethRev)} cr in FY26 (${gr(s26.ethRev, s25.ethRev)}; like-to-like ${s26.ethLtl}%), EBITDA ₹${n0(s26.ethEbitda)} cr against ₹${n0(s25.ethEbitda)} cr. The profit is in the designer brands (Sabyasachi, Tarun Tahiliani), where ABFRL owns 51%; TCNS (W, Aurelia), Tasva and Jaypore still lose money (Tasva ₹${n0(145)} cr and Jaypore ₹${n0(57)} cr at the entity level in FY26). The business is seasonal: EBITDA was ₹${n0(sq('Q3FY26').ethEbitda)} cr in the wedding quarter (Q3FY26) and ₹${n1(q1.ethEbitda)} cr in Q1FY27, when revenue grew only ${gr(q1.ethRev, q1a.ethRev)}. ${quote(3)} (Q1FY27 call).` },
    { h: 'TMRW: digital-first brands' },
    { p: `Revenue ₹${n0(s26.tmrwRev)} cr in FY26 (${gr(s26.tmrwRev, s25.tmrwRev)}), EBITDA loss ₹${n0(-s26.tmrwEbitda)} cr (₹${n0(-s25.tmrwEbitda)} cr in FY25); Q1FY27 revenue ${gr(q1.tmrwRev, q1a.tmrwRev)}, loss ₹${n0(-q1.tmrwEbitda)} cr (₹${n0(-q1a.tmrwEbitda)} cr). ${quote(4)} (Q1FY27 and Q4FY26 calls). We assume losses of ₹${tmrwPath('base').slice(0, 3).map(r => n0(-r.ebitda)).join(' / ')} cr in FY27-29E and breakeven in FY30E, the later end of management's range. In the valuation the losses still to come are deducted at present value (₹${n0(-TMRW_ADJ.base)} cr in the base case, ₹${n0(-TMRW_ADJ.bear)} cr in the bear case).` },
    { h: 'Luxury and others: The Collective, mono-brand stores, Galeries Lafayette' },
    { p: `Revenue ₹${n0(s26.othRev)} cr in FY26 (${gr(s26.othRev, s25.othRev)}) and ₹${n0(q1.othRev)} cr in Q1FY27 (${gr(q1.othRev, q1a.othRev)}) with the Galeries Lafayette store opened in Mumbai in November 2025. The segment's reported EBITDA (₹${n0(s26.othEbitda)} cr in FY26) includes the group's treasury income, so it overstates what luxury retail earns; it was ₹${n0(q1.othEbitda)} cr in Q1FY27 against ₹${n0(q1a.othEbitda)} cr a year earlier. ${quote(5)} (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Segment results (₹ crore, company basis: after Ind AS 116, incl. other income, before one-off gains)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      row('Pantaloons revenue', 'pantRev'), row('Pantaloons EBITDA', 'pantEbitda'), mrow('pant'),
      row('Ethnic revenue', 'ethRev'), row('Ethnic EBITDA', 'ethEbitda'), mrow('eth'),
      row('TMRW revenue', 'tmrwRev'), row('TMRW EBITDA', 'tmrwEbitda'),
      row('Luxury and others revenue', 'othRev'), row('Luxury and others EBITDA (incl. treasury income)', 'othEbitda'),
      row('Elimination: revenue', 'elimRev'), row('Elimination: EBITDA', 'elimEbitda'),
      { hl: true, cells: ['**Group revenue / EBITDA**', `**${n0(s25.consRev)} / ${n0(s25.segEbitda)}**`, `**${n0(s26.consRev)} / ${n0(s26.segEbitda)}**`, `**${n0(q1a.consRev)} / ${n0(q1a.segEbitda)}**`, `**${n0(q1.consRev)} / ${n0(q1.segEbitda)}**`] },
    ], source: 'Q4FY26 presentation slides 9, 12; Q1FY27 presentation slide 9' } },
    { pair: [
      { type: 'column', title: 'Segment revenue by quarter: Q3 is the festive and wedding quarter', unit: '₹ crore', x: QX, series: [{ name: 'Pantaloons', values: SQ.map(q => q.pantRev), fmt: 'num' }, { name: 'Ethnic', values: SQ.map(q => q.ethRev), fmt: 'num' }, { name: 'TMRW', values: SQ.map(q => q.tmrwRev), fmt: 'num' }, { name: 'Luxury & others', values: SQ.map(q => q.othRev), fmt: 'num' }], labels: 'none', source: 'Quarterly presentations, Q1FY26 to Q1FY27' },
      { type: 'column', title: 'Segment EBITDA by quarter: ethnic swings with weddings, TMRW loses ₹40-60 cr every quarter', unit: '₹ crore (company basis)', x: QX, series: [{ name: 'Pantaloons', values: SQ.map(q => q.pantEbitda), fmt: 'num' }, { name: 'Ethnic', values: SQ.map(q => Math.round(q.ethEbitda)), fmt: 'num' }, { name: 'TMRW', values: SQ.map(q => q.tmrwEbitda), fmt: 'num' }], labels: 'none', source: 'Quarterly presentations, Q1FY26 to Q1FY27' },
    ] },
    { callout: `**So what:** on our numbers Pantaloons' EBITDA grows from ₹${n0(s26.pantEbitda)} cr to ₹${n0(seg('pant').adjEbitda[2])} cr by FY29E and ethnic from ₹${n0(s26.ethEbitda)} cr to ₹${n0(seg('eth').adjEbitda[2])} cr, while TMRW's loss narrows to ₹${n0(-seg('tmrw').adjEbitda[2])} cr. That lifts group EBITDA before other income from ₹${n0(X.A.ebitda[X.b])} cr to ₹${n0(F.ebitda[2])} cr, but not enough to cover depreciation and interest of ₹${n0(F.dep[2] + F.interest[2])} cr.` },
  ],
};

const moatRows = [
  ['Pantaloons: scale and own brands', rs(D.moat.pantaloons), 'Moderate'],
  ['Ethnic: scarce designer brands', rs(D.moat.ethnic), 'Strong for designer brands, weak for the rest'],
  ['Pricing power', 'Raw-material inflation of ~4% in 2026, of which Pantaloons has passed on about half (Q1FY27 call); Q1FY27 EBITDA margin fell to 8.2% from 9.3%.', 'Weak'],
  ['Ownership of the best brands', 'Sabyasachi and Tarun Tahiliani are 51% owned; partners hold put options carried at ₹1,558 cr (AR FY26 notes 24, 29).', 'Moderate'],
  ['Returns on capital', rs(D.moat.limits), 'Weak'],
  ['Group parentage and funding', 'CRISIL AA+/Stable; ₹4,239 cr of equity raised in 2025 with the promoter group taking ₹1,298 cr of it.', 'Strong'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: two scarce designer brands and a large department-store chain; no business yet earns its cost of capital',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: moatRows.map(r => [r[0], r[1], `**${r[2]}**`]), source: rs(D.moat.src) + '; AR FY26; GAM Research' } },
    { callout: '**Verdict: narrow.** Sabyasachi and Tarun Tahiliani are hard to copy, and Pantaloons has scale and its own labels. But Pantaloons is growing slowly in a format where newer value chains are expanding, the newer bets (OWND, Tasva, TMRW, Galeries Lafayette) are sub-scale and loss-making, and the group as a whole does not cover rent, depreciation and interest. Competitive position: AMBER.' },
  ],
};

module.exports = { segments, moat };
