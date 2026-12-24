// Cholamandalam Financial Holdings report, part B-2: the story in charts, what the company owns, history.
const X = require('./CHOLAHLDNG.ctx');
const { C, n0, n1, price, ps, pCifc, pCms, pRs, pNoa, pDisc, ltv, all, now, medAll, medPost, derived, V, SC, qlab, tpAt, X0, CIFC_TP, peVal } = X;
const wf = [pCifc, pCms, { value: pRs.value + pNoa.value }, pDisc].map(p => Math.round(ps(p.value))); wf.push(wf.reduce((s, v) => s + v, 0));
const ST = C.structure.stakes;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the holdings less a ${derived.base}% discount`, unit: '₹ per share (base case)', x: ['CIFCL stake', 'Chola MS (60%)', 'Other, net', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; CIFCL at the NSE close on 30-Sep-2026; Chola MS at 25x FY26 profit' },
      { type: 'line', title: `The discount: ${n1(medAll)}% median since 2021, ${n1(now.disc)}% now`, unit: 'Discount to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 30, max: 75, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'CFHL\'s price fell 36% from Jun-2025 to Sep-2026…', unit: 'CFHL share price at quarter-end (₹)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'CFHL', values: all.slice(-12).map(r => Math.round(r.px)), fmt: 'num' }], labels: 'none', source: 'NSE closes' },
      { type: 'column', title: '…while CIFCL ended where it started', unit: 'CIFCL share price at quarter-end (₹)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'CIFCL', values: all.slice(-12).map(r => Math.round(r.c)), fmt: 'num' }], labels: 'none', source: 'NSE closes' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the discount', unit: `Value under each discount, ₹; price ₹${n0(price)}`, x: [`${derived.bear}% (bear: today)`, `${derived.base}% (base: median since 2021)`, `${Math.round(medPost)}% (since Dec-2024)`, `${derived.bull}% (bull: 25th percentile)`], series: [{ name: 'Value', values: [tpAt({ d: derived.bear }), tpAt(), tpAt({ d: medPost }), tpAt({ d: derived.bull })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; holdings at base values' },
      { type: 'stacked', title: 'What one share holds (₹)', unit: '₹ per CFHL share, 30-Sep-2026', x: ['Holdings', 'Price'], series: [{ name: 'CIFCL stake', values: [Math.round(ps(pCifc.value)), 0], fmt: 'num' }, { name: 'Chola MS', values: [Math.round(ps(pCms.value)), 0], fmt: 'num' }, { name: 'Other', values: [Math.round(ps(pRs.value + pNoa.value)), 0], fmt: 'num' }, { name: 'Share price', values: [0, price], fmt: 'num', color: '#b4232a' }], labels: 'none', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Chola MS: premium grows, profit halved in FY26', unit: 'Chola MS profit after tax (₹ crore, IGAAP)', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'PAT', values: [C.cms.fy25.pat, C.cms.fy26.pat, C.cms.q1fy26.pat, C.cms.q1fy27.pat], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation p50 (combined ratio 110.2%, 115.2%, 114.8%, 120.4%)' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', 'CIFCL at our ₹1,880 target', 'P/E cross-check', 'Look-through value'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, tpAt({ c: CIFC_TP }), peVal('base'), Math.round(ps(ltv))], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research. No broker note on CFHL stood on 30-Sep-2026' },
    ] },
  ],
};

const vr = (nm, what, p, how) => [`**${nm}**`, what, n0(p.value), n0(ps(p.value)), `${n1(p.value / ltv * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'The Murugappa group\'s financial-services holdco: 43.7% of CIFCL, 60% of Chola MS',
  blocks: [
    { p: `Cholamandalam Financial Holdings (CFHL) is the old Tube Investments of India. When the cycles, tubes and metal-formed businesses were demerged into a new Tube Investments in 2017, this company kept the financial-services stakes and became TI Financial Holdings, later renamed. It is registered with the RBI as a core investment company and runs no business of its own. It owns ${ST.cifcl.pct}% of Cholamandalam Investment and Finance (CIFCL), a listed lender with ₹2.54 lakh cr of loans under management (June 2026); ${ST.cms.pct}% of Chola MS General Insurance (Mitsui Sumitomo owns the other 40%); and ${ST.cmsrsl.pct}% of Chola MS Risk Services, a small risk-engineering consultancy.` },
    { exhibit: { type: 'table', title: `What CFHL owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of total', 'How we value it'], wide: [1, 5], rows: [
      vr('CIFCL', '37.29 crore shares (43.74%)', pCifc, `NSE close ₹${n0(X0.CHOLAFIN)}`), vr('Chola MS General Insurance', '17.93 crore shares (60%), unlisted', pCms, '25x FY26 profit (street multiple for an unlisted general insurer)'),
      vr('Chola MS Risk Services', '49.5%, unlisted', pRs, 'Book, Jun-2026'), vr('Other net assets', 'Bank deposits and small holdings, after the FY26 dividend', pNoa, 'Book, Jun-2026'),
      { hl: true, cells: ['**Look-through value**', 'No debt', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, '100%', `Price ₹${n0(price)} is ${n1(now.disc)}% below`] },
    ], source: 'FY26 annual report (note 5); Q1FY27 presentation p4, p7; NSE closes on 30-Sep-2026; GAM Research' } },
    { p: `**CIFCL is ${Math.round(pCifc.value / ltv * 100)}% of the value.** Buying CFHL is mostly buying CIFCL through a wrapper. Under Ind AS, CFHL consolidates CIFCL as a subsidiary although it owns less than half, because it controls it in practice; that is why the consolidated accounts show a ₹2.68 lakh cr balance sheet and a ₹3,044 cr minority-interest line. The insurer is ${Math.round(pCms.value / ltv * 100)}% of the value and is having a poor year.` },
    { p: '**Two holding layers.** The Murugappa family holds CFHL mostly through Ambadi Investments (37.69%), and CFHL holds CIFCL. Ambadi also owns 3.96% of CIFCL directly. A minority shareholder in CFHL sits two steps away from the loan book.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: a demerger, a diluted stake, and a discount that swung from 38% to 67%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['Dec-2015', 'Sells 14% of Chola MS to Mitsui Sumitomo at ₹211 a share (₹883 cr)', 'MSI to 40%; values Chola MS at about ₹6,300 cr, 8.5x book then. The last price paid for Chola MS shares'],
      ['2016-17', 'Manufacturing businesses demerged (appointed date 1-Apr-2016, effective 1-Aug-2017)', 'Company becomes TI Financial Holdings, a pure holdco; FY15-FY17 figures not comparable'],
      ['FY20', 'Adds 1.02 crore CIFCL shares; CIFCL splits its shares (₹10 to ₹2)', '37,28,85,889 CIFCL shares, unchanged since'],
      ['2022-23', 'CIFCL re-rates; CFHL lags', 'Discount widens from 43-46% (2021) to 67% (Mar-2023)'],
      ['Oct-2023', 'CIFCL raises ₹4,000 cr in a QIP (half equity, half CCDs converting by 30-Sep-2026); CFHL stays out', 'Stake 45.47% (Mar-21) to 43.74% (Jun-26)'],
      ['Sep-2024 to Sep-2025', 'Holding companies re-rate across the market', 'CFHL\'s discount narrows to 38-47%'],
      ['FY25', 'Dividend raised from ₹0.55 to ₹1.30 a share', '₹24 cr a year'],
      ['FY26', 'Chola MS combined ratio rises to 115.2%; profit falls from ₹507 cr to ₹331 cr', 'Consolidated profit growth slows to 16%'],
      ['Jun-2025 to Sep-2026', 'CFHL falls from ₹2,166 to ₹1,386; CIFCL ends where it started (₹1,628 to ₹1,620)', 'Discount back to 60%'],
    ], source: 'Annual reports FY21-FY26; NSE circular (Sep-2017); Business Standard (25-Dec-2015); NSE closes; Q1FY27 presentation' } },
    { callout: '**Why the history matters for valuation.** Our discount rule takes the median since April 2021. That window holds both the wide years (2022-24: 52-67%) and the 2024-25 holding-company re-rating (38-47%). We keep all of it, as the rule says, and show the post-re-rating window separately in Valuation.' },
  ],
};
module.exports = { narrative, business, history };
