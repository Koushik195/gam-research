// Max Financial Services report, part B-2: the story in charts, what the company owns, history.
const X = require('./MFSL.ctx');
const { C, n0, n1, n2, price, sh, ps, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt, ins, cNow, ltvT, pDisc, sNow, evJun26, evJun27, ST, xVal, streetVal, PS } = X;
const wf = [Math.round(ps(ins)), Math.round(ps(cNow)), Math.round(ps(pDisc.value))]; wf.push(wf.reduce((s, v) => s + v, 0));
const NM = { HDFCLIFE: 'HDFC Life', SBILIFE: 'SBI Life', ICICIPRULI: 'ICICI Pru Life' };
const sorted = [...ST.brokers].sort((a, b) => a.target - b.target);

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: Axis Max Life at the listed insurers' P/EV, less a ${derived.base}% discount`, unit: '₹ per MFSL share (base case)', x: ['80% of Axis Max Life', 'Holdco cash', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: `GAM Research; EV Jun-27E ₹${n0(evJun27)} cr × ${n2(now.ppm)}x (median P/EV of HDFC Life, SBI Life, ICICI Pru Life on 30-Sep-2026)` },
      { type: 'line', title: `MFSL's discount to look-through value: ${n1(medAll)}% median since 2021, ${n1(now.disc)}% now`, unit: 'Discount (%); negative = premium', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: -30, max: 45, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }, { v: 0, text: 'No discount' }], source: 'BSE/NSE closes, MFSL and peer EV disclosures, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'line', title: 'The listed life insurers have de-rated by 28-46% against their own history', unit: 'Price ÷ last published EV (x)', x: all.map(r => qlab(r.d)), series: PS.map((k, i) => ({ name: NM[k], values: all.map(r => Math.round(r.pp[i] * 100) / 100), fmt: 'x' })), labels: 'last', source: 'BSE/NSE closes; company EV disclosures; GAM Research' },
      { type: 'line', title: 'MFSL held up: from well below the peers\' P/EV to above it', unit: 'P/EV (x)', x: all.map(r => qlab(r.d)), series: [{ name: 'MFSL (price ÷ its share of EV)', values: all.map(r => Math.round(r.pev * 100) / 100), fmt: 'x' }, { name: 'Peers\' median', values: all.map(r => Math.round(r.ppm * 100) / 100), fmt: 'x' }], labels: 'last', source: 'GAM Research; MFSL P/EV = market value ÷ (stake × EV + holdco cash)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the discount', unit: `Value under each discount, ₹; price ₹${n0(price)}`, x: [`${derived.bear}% (bear: 2021-24 median)`, `${derived.base}% (base: median since 2021)`, '0% (merger closes the gap)', `${n1(medPost)}% (since Dec-2024)`, `${derived.bull}% (today, bull)`], series: [{ name: 'Value', values: [tpAt({ d: derived.bear }), tpAt(), tpAt({ d: 0 }), tpAt({ d: medPost }), tpAt({ d: derived.bull })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; Axis Max Life at base values' },
      { type: 'hbar', title: 'We are below every broker: they pay ~2x EV, the listed insurers trade at 1.2-2.0x', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', ...sorted.map(b => b.broker)], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, ...sorted.map(b => b.target)], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; broker targets standing on 30-Sep-2026 (see Street view)' },
    ] },
    { pair: [
      { type: 'column', title: 'Embedded value keeps compounding', unit: 'Axis Max Life EV (₹ crore), quarter-ends', x: C.ev.filter(r => r.date >= '2023-03-31').map(r => qlab(r.date)), series: [{ name: 'EV', values: C.ev.filter(r => r.date >= '2023-03-31').map(r => r.ev), fmt: 'num' }], labels: 'ends', source: 'MFSL investor presentations; includes Axis capital of ₹1,612 cr (Q1FY25) and ₹381 cr (Q1FY27)' },
      { type: 'stacked', title: 'What one MFSL share holds, and what it costs', unit: '₹ per share, 30-Sep-2026', x: ['Attributable EV', 'EV × peers\' P/EV', 'Price'], series: [{ name: 'Value', values: [Math.round(sNow * evJun26 / sh), Math.round(sNow * evJun26 * now.ppm / sh), 0], fmt: 'num' }, { name: 'Share price', values: [0, 0, price], fmt: 'num', color: '#b4232a' }], labels: 'all', source: 'GAM Research; EV at 30-Jun-2026 (the latest published)' },
    ] },
  ],
};

const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A holding company with one asset: 80% of Axis Max Life, India\'s largest private life insurer without a bank promoter',
  blocks: [
    { p: `Max Financial Services (MFSL) owns ${n1(sNow * 100)}% of Axis Max Life Insurance (formerly Max Life). Axis Bank and its subsidiaries own the other 19.99%. MFSL has no other business, ten employees, no executive director and no debt. Its value is therefore its share of the insurer, less whatever discount the market charges for holding it through a listed shell. Mitsui Sumitomo Insurance, which swapped its Max Life shares into MFSL in 2020, owns 21.86% of MFSL; the founding Max group (Analjit Singh) about 1.25%.` },
    { exhibit: { type: 'table', title: `What MFSL owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'How we value it'], wide: [1, 4], rows: [
      ['**Axis Max Life**', `${n1(sNow * 100)}% of an insurer with EV ₹${n0(evJun26)} cr (Jun-2026)`, n0(sNow * evJun26), n0(sNow * evJun26 / sh), 'Embedded value (attributable), before any multiple'],
      ['**Same, at the listed insurers\' P/EV**', `× ${n2(now.ppm)}x`, n0(sNow * evJun26 * now.ppm), n0(sNow * evJun26 * now.ppm / sh), 'Median of HDFC Life, SBI Life, ICICI Pru Life on 30-Sep-2026'],
      ['**Holding-company cash**', 'Liquid funds, Mar-26', n0(cNow), n1(cNow / sh), 'Book; no borrowings'],
      { hl: true, cells: ['**Market value of MFSL**', `${n0(C.shares.crore * 100)} lakh shares × ₹${n0(price)}`, `**${n0(now.mcap)}**`, `**${n0(price)}**`, `${n1(-now.disc)}% ${now.disc < 0 ? 'above' : 'below'} look-through value today`] },
    ], source: 'MFSL investor presentation Q1FY27 (13-Aug-2026); FY26 results; NSE close 30-Sep-2026; GAM Research' } },
    { p: '**Axis Max Life in brief.** It sells savings (participating and non-participating), unit-linked, protection and annuity policies through Axis Bank, its own agency force, online and other bank and broker partners. In Q1FY27 its individual new business was ₹1,810 cr (+17%), a 10.1% share of the private-sector market; protection was 25% of new business. Assets under management were ₹2,02,621 cr. Axis Bank is both its second shareholder and its biggest distributor, with brokers putting its share of the bank\'s life-insurance sales at 65-70%.' },
    { callout: '**One asset, two owners with their own plans.** Axis Bank has said it would like to reach 30%; the merger approved in principle in January 2026 would fold MFSL into Axis Max Life and list the insurer directly. Both change what an MFSL share is a claim on.' },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: Axis comes in, Mitsui Sumitomo goes up a level, and a merger is finally on the table',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['Dec-2020', 'Mitsui Sumitomo (MSI) swaps 39.5 crore Max Life shares for 7.55 crore new MFSL shares at ₹565.11', 'MFSL shares 26.95 → 34.51 crore; MSI owns 21.9% of MFSL'],
      ['Mar/Apr-2021', 'Axis entities buy 12% of Max Life from MFSL at ₹31.5-32.1 a share (₹736 cr)', 'MFSL 81.83%; MFSL books an ₹88 cr impairment and ₹33 cr loss on the sale'],
      ['Nov-2022', 'MFSL buys MSI\'s last 5.17% of Max Life at ₹85 a share (₹843 cr)', 'MFSL 87.0%; holdco cash down from ~₹917 cr to under ₹100 cr'],
      ['17-Apr-2024', 'Axis Bank subscribes ₹1,612 cr of new shares at ~₹113', 'Axis 19.02%, MFSL 80.98%; EV +₹1,612 cr'],
      ['FY26', 'GST exemption on individual life premiums removes input-tax credit; labour codes from 21-Nov-2025', 'EV hit ₹268 cr (Sep-25) and ₹310 cr for the year; FY26 profit ₹84 cr'],
      ['Dec-2025', 'Insurance laws amended (Sabka Bima Sabki Raksha Act, 2025)', 'A non-insurer can now merge into an insurer'],
      ['28-Jan-2026', 'MFSL board approves in principle merging MFSL into Axis Max Life; Axis gives an in-principle no-objection', 'Would list the insurer and remove the holdco layer; needs IRDAI, NCLT and shareholder approval'],
      ['Q1FY27', 'Axis Bank subscribes ₹381 cr at ₹151.90', 'Axis 19.99%, MFSL 80.01%'],
      ['31-Jul-2026', 'Axis Max Life calls ~₹485 cr of subordinated debt, to be re-raised', 'Solvency 198% at June'],
    ], source: 'MFSL results filings FY21-FY26 (FY26 notes 5-8 and 50), investor presentations, Q1FY27 call transcript (20-Aug-2026)' } },
    { callout: '**Why the history matters for valuation.** Our discount rule takes the median since April 2021. MFSL traded 17-38% below its look-through value from 2022 to September 2024, then close to or above it from December 2024, as the listed insurers de-rated and a merger route opened. We keep every quarter, as the rule says, and show the post-December-2024 window separately.' },
  ],
};
module.exports = { narrative, business, history };
