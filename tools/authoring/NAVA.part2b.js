// Nava report, part 2b: Zambia in depth (Maamba Phase I and mine, ZESCO, Phase II, solar, minorities and the cash path).
const X = require('./NAVA.ctx');
const { C, SA, yr, A26, ZB, zb, F, n0, n1, qq } = X;
const B = C.business, fy = ['FY23', 'FY24', 'FY25', 'FY26'];
const usd = (f, k) => yr(f)[k];
const yrs = F.years;
const p1Usd = ZB.p1.revUsd.map((r, i) => r * ZB.p1.margin[i] / 100);

const zambia = {
  id: 'zambia', nav: 'Zambia: Maamba', kicker: 'Zambia', title: 'Maamba: a ~US$125-135 m a year EBITDA machine with one customer; Phase II and solar add ~60% by FY29E',
  blocks: [
    { p: `${B.zambiaPower} ${B.zambiaCoal}` },
    { exhibit: { type: 'table', title: 'Maamba Energy: reported vs operating EBITDA (US$ million)', head: ['', ...fy, 'Q1FY27'], rows: [
      ['Operating revenue', ...fy.map(f => n1(usd(f, 'melOpRevUsd'))), '63.8 (est.)'],
      ['EBITDA as reported (incl. other income and ECL write-back)', ...fy.map(f => n1(usd(f, 'melEbitdaUsd'))), '34.0'],
      ['less: ECL write-back on ZESCO arrears', ...fy.map(f => n1(-usd(f, 'melEclUsd'))), '−0.5'],
      ['less: Maamba\'s other income (interest, FX, property gains)', ...fy.map(f => n1(-usd(f, 'melOiUsd'))), '−1.5 (est.)'],
      { hl: true, cells: ['**Operating EBITDA**', ...fy.map(f => `**${n1(usd(f, 'melOpEbUsd'))}**`), '**32.0** (est.)'] },
      ['Operating EBITDA margin', ...fy.map(f => `${Math.round(usd(f, 'melOpEbUsd') / usd(f, 'melOpRevUsd') * 100)}%`), '50% (est.)'],
      ['Profit after tax (as reported)', ...fy.map(f => n1(usd(f, 'melPatUsd'))), '16.7'],
      ['Plant load factor', ...fy.map(f => `${n1(usd(f, 'melPlf'))}%`), '89.3%'],
    ], source: 'AR FY24 (MCL table: FY24 EBITDA US$159.1 m on operating revenue US$241.0 m + other income US$18.8 m), AR FY26 (MEL table), Q1FY27 presentation. FY25-FY26 operating revenue = Zambia revenue from external customers ÷ average rupee rate; Q1FY27 split between operating revenue and other income estimated (GAM).' } },
    { p: `**Margins are drifting down.** Operating EBITDA margin was ${Math.round(usd('FY23', 'melOpEbUsd') / usd('FY23', 'melOpRevUsd') * 100)}% in FY23 and ${Math.round(usd('FY26', 'melOpEbUsd') / usd('FY26', 'melOpRevUsd') * 100)}% in FY26; Q4FY26 was ~42% and Q1FY27 ~50% (Q1FY26 ~61%). Mining costs rose and the kwacha's ~32% rise against the dollar in FY26 lifted local costs in dollar terms, while the tariff is indexed in dollars. The CFO guides to a sustainable 45-50% for Maamba; we use 48%, i.e. US$${p1Usd.map(n1).join(' / ')} m of Phase I EBITDA in FY27-29E on operating revenue of US$${ZB.p1.revUsd.join(' / ')} m.` },
    { pair: [
      { type: 'column', title: 'Maamba quarterly EBITDA (as reported): down 33% year on year in Q1FY27', unit: 'US$ million', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'EBITDA', values: ['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => qq(q).melEbitdaUsd), fmt: 'n1' }, { name: 'Revenue', values: ['Q1FY26', 'Q4FY26', 'Q1FY27'].map(q => qq(q).melRevUsd), fmt: 'n1', grey: true }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations. Q1FY26 included a US$8.7 m ECL write-back; Q1FY27 US$0.5 m.' },
      { type: 'stacked', title: 'Zambia EBITDA build: Phase II and solar from FY27-28E', unit: '₹ crore (US$ × ₹/US$)', x: yrs, series: [{ name: 'Phase I (power + mine)', values: zb.map(r => Math.round(r.p1E)), fmt: 'num' }, { name: 'Phase II 300 MW', values: zb.map(r => Math.round(r.p2E)), fmt: 'num' }, { name: 'Solar 100 MW', values: zb.map(r => Math.round(r.sE)), fmt: 'num' }], labels: 'none', source: 'GAM estimates (zamBuild): ₹/US$ ' + ZB.fx.join(' / ') },
    ] },
    { p: `**Phase II.** ${B.phase2} **Solar.** ${B.solar}` },
    { exhibit: { type: 'table', title: 'Our Zambia build', head: ['', ...yrs, 'Basis'], wide: [4], rows: [
      ['₹ per US$ (average)', ...ZB.fx.map(n1), '30-Sep-2026 close ~95.8; ~1.5% a year'],
      ['Phase I revenue (US$ m)', ...ZB.p1.revUsd, 'FY26 US$247.5 m, indexed ~1.6% a year; ~2,100 MU'],
      ['Phase I EBITDA margin', ...ZB.p1.margin.map(m => m + '%'), 'CFO: 45-50% sustainable; FY26 51%, Q1FY27 ~50%'],
      ['Phase II share of a full year', ...ZB.p2.share.map(s => Math.round(s * 100) + '%'), 'Both units by Q2FY28 (Q1FY27 call); ramp-up and stabilisation'],
      ['Phase II revenue (US$ m)', ...ZB.p2.share.map(s => Math.round(ZB.p2.fullRevUsd * s)), `US$${ZB.p2.fullRevUsd} m a year: ~2,000 MU at 9.5 US cents`],
      ['Phase II EBITDA margin', ...yrs.map(() => ZB.p2.margin + '%'), 'Below Phase I (lower tariff); management\'s ~15% return on equity implies ~33%'],
      ['Solar revenue (US$ m)', ...ZB.solar.share.map(s => n1(ZB.solar.fullRevUsd * s)), 'US$20-22 m a year from Oct-2026; 85% margin'],
      { hl: true, cells: ['**Zambia EBITDA (₹ cr)**', ...zb.map(r => `**${n0(r.eb)}**`), `FY26 ₹${n0(A26.zamEb)} cr`] },
    ], source: 'AR FY26; Q1FY27 call (14-Aug-2026); GAM estimates' } },
    { callout: `**Who gets the money.** ZCCM-IH owns 35% of Maamba and of the solar company. In FY26 Maamba repaid its shareholder loans and paid a US$175 m dividend (Nava Global's share ~US$114 m); Nava Global then paid Nava US$24 m of dividends and bought back US$50 m of its own shares, keeping the rest for its Phase II and solar equity (US$66.4 m invested in FY26). In Q1FY27 Nava Global declared a US$15 m dividend. Nava pays Indian tax on these receipts, which is why Q1FY27's tax rate was 25% against ~13% before one-offs in FY26. Nava's own O&M companies (Nava Energy) run both Maamba phases, which keeps part of the margin at 100% ownership.` },
  ],
};

module.exports = { zambia };
