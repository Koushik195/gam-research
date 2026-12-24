// Bajaj Holdings report, part B-2: the story in charts, what the company owns, history.
const X = require('./BAJAJHLDNG.ctx');
const { C, n0, n1, price, sh, ps, pBal, pBfs, pMsl, pIns, pOg, pFin, pNoa, pDisc, ltv, all, now, medAll, medPre, medPost, derived, V, SC, qlab, tpAt, X0 } = X;
const wf = [pBal, pBfs, pIns, pMsl, { value: pOg.value + pFin.value + pNoa.value }, pDisc].map(p => Math.round(ps(p.value))); wf.push(wf.reduce((s, v) => s + v, 0));
const ST = C.stakes;

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'waterfall', title: `Our target: the holdings less a ${derived.base}% discount`, unit: '₹ per share (base case)', x: ['Bajaj Auto', 'Bajaj Finserv', 'Insurers', 'Mah. Scooters', 'Other, net', 'Discount', 'Value'], series: [{ name: '₹/share', values: wf }], fmt: 'num', totalFmt: 'num', source: 'GAM Research; listed stakes at NSE closes on 30-Sep-2026, the rest at Mar-2026 audited values' },
      { type: 'line', title: `The discount: ${n1(medAll)}% median since 2021, ${n1(now.disc)}% now`, unit: 'Discount to look-through value (%)', x: all.map(r => qlab(r.d)), series: [{ name: 'Discount', values: all.map(r => Math.round(r.disc * 10) / 10), fmt: 'pct' }], labels: 'last', min: 20, max: 80, lines: [{ v: derived.base, text: `Median ${derived.base}%`, color: '#cf8f1f' }], source: 'NSE closes, annual reports, GAM Research (method in Valuation)' },
    ] },
    { pair: [
      { type: 'column', title: 'The share price ran ahead of the stakes in 2024-25, then fell back', unit: 'BHIL share price at quarter-end (₹)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'BHIL', values: all.slice(-12).map(r => Math.round(r.px)), fmt: 'num' }], labels: 'none', source: 'NSE closes' },
      { type: 'column', title: 'Look-through value per share moved far less', unit: 'Look-through value per BHIL share at quarter-end (₹)', x: all.slice(-12).map(r => qlab(r.d)), series: [{ name: 'Look-through', values: all.slice(-12).map(r => Math.round(r.ltv / X.H.shares)), fmt: 'num' }], labels: 'none', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What decides the rating: the discount', unit: `Value under each discount, ₹; price ₹${n0(price)}`, x: [`${derived.bear}% (bear: pre-2024 median)`, `${derived.base}% (base: median since 2021)`, `${derived.bull}% (today)`, `${Math.round(medPost)}% (since Dec-2024)`], series: [{ name: 'Value', values: [tpAt({ d: derived.bear }), tpAt(), tpAt({ d: now.disc }), tpAt({ d: medPost })], fmt: 'inr' }], labels: 'all', highlight: `${derived.base}% (base: median since 2021)`, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research; holdings at base values' },
      { type: 'stacked', title: 'What one share holds (₹)', unit: '₹ per BHIL share, 30-Sep-2026', x: ['Holdings', 'Price'], series: [{ name: 'Bajaj Auto + Bajaj Finserv', values: [Math.round(ps(pBal.value + pBfs.value)), 0], fmt: 'num' }, { name: 'Insurers', values: [Math.round(ps(pIns.value)), 0], fmt: 'num' }, { name: 'Other', values: [Math.round(ps(pMsl.value + pOg.value + pFin.value + pNoa.value)), 0], fmt: 'num' }, { name: 'Share price', values: [0, price], fmt: 'num', color: '#b4232a' }], labels: 'none', source: 'GAM Research' },
    ] },
    { pair: [
      { type: 'column', title: 'Financial investments sold down to meet the core-investment-company rules', unit: 'Financial investments at market value (₹ crore, March)', x: X.IT.map(r => 'Mar-' + r.fy.slice(2)), series: [{ name: 'Financial investments', values: X.IT.map(r => Math.round(r.financial)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY21-FY26 (MD&A table 1)' },
      { type: 'hbar', title: 'Our target against the price', unit: '₹ per share', x: ['GAM bear', 'GAM base', 'GAM bull', 'Share price', 'Sharekhan (Mar-2025, stale)', 'Look-through value'], series: [{ name: '₹/share', values: [SC.bear.tp, V.tp, SC.bull.tp, price, 14346, Math.round(ps(ltv))], fmt: 'inr' }], labels: 'all', highlight: 'GAM base', source: 'GAM Research; Sharekhan note of 18-Mar-2025 via Trendlyne (the only broker; 18 months old)' },
    ] },
  ],
};

const vr = (nm, what, p, how) => [`**${nm}**`, what, n0(p.value), n0(ps(p.value)), `${n1(p.value / ltv * 100)}%`, how];
const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'The Bajaj group\'s holding company: Bajaj Auto, Bajaj Finserv, and now the insurers',
  blocks: [
    { p: `Bajaj Holdings & Investment (BHIL) is the original Bajaj Auto Ltd, incorporated in 1945. In 2008 its businesses were demerged into today\'s Bajaj Auto and Bajaj Finserv, and it kept stakes in both. It has no operations of its own. It holds ${ST.bajajAuto.pctDirect}% of Bajaj Auto and ${ST.bajajFinserv.pctDirect}% of Bajaj Finserv directly (${ST.bajajAuto.pctGroup}% and ${ST.bajajFinserv.pctGroup}% with its subsidiary Maharashtra Scooters), 51% of Maharashtra Scooters, and since January 2026 ${ST.insurance.pct}% each of Bajaj General Insurance and Bajaj Life Insurance. Bajaj Finserv in turn owns 51% of Bajaj Finance and 77% of the two insurers.` },
    { exhibit: { type: 'table', title: `What BHIL owns on ${X.ASOF_TXT}`, head: ['Item', 'What it is', 'Value (₹ cr)', '₹ / share', 'Share of total', 'How we value it'], wide: [1, 5], rows: [
      vr('Bajaj Auto', '9.55 crore shares', pBal, `NSE close ₹${n0(X0['BAJAJ-AUTO'])}`), vr('Bajaj Finserv', '61.27 crore shares', pBfs, `NSE close ₹${n0(X0.BAJAJFINSV)}`),
      vr('Bajaj General + Bajaj Life', '18.10% of each; unlisted', pIns, 'Audited fair value, Mar-26'), vr('Maharashtra Scooters', '51%, listed', pMsl, `NSE close ₹${n0(X0.MAHSCOOTER)}`),
      vr('Other group companies', 'Bajaj Electricals, Bajel, Indef, Mukand, Hercules', pOg, 'Market value, Mar-26'), vr('Financial investments, properties', 'Deposits, funds, unlisted shares, offices', pFin, 'Market value, Mar-26'),
      vr('Other net assets', 'Deferred tax and payables, after FY26-27 dividends', pNoa, 'Book, rolled forward'),
      { hl: true, cells: ['**Look-through value**', 'No debt', `**${n0(ltv)}**`, `**${n0(ps(ltv))}**`, '100%', `Price ₹${n0(price)} is ${n1(now.disc)}% below`] },
    ], source: 'FY26 annual report (MD&A tables 1-2, notes 5 and 31); NSE closes on 30-Sep-2026; GAM Research' } },
    { p: `**Bajaj Auto and Bajaj Finserv are ${Math.round((pBal.value + pBfs.value) / ltv * 100)}% of the value.** Buying BHIL is mostly buying those two stocks through a wrapper. The insurers add ${Math.round(pIns.value / ltv * 100)}%: they are unlisted, and BHIL bought them from Allianz alongside Bajaj Finserv, at a price agreed within the group and the departing partner.` },
    { p: `**Cross-holdings.** Bajaj Auto owns ${C.crossHoldings.bajajAutoInBHIL.pct}% of BHIL and Maharashtra Scooters ${C.crossHoldings.mslInBHIL.pct}%. Part of what BHIL owns is, indirectly, itself. We count BHIL\'s full share count and do not adjust for this, as is usual.` },
  ],
};

const history = {
  id: 'history', nav: 'History & events', kicker: 'History', title: 'History: one demerger, one block sale, one insurance deal, and a new regulatory label',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Effect'], wide: [1, 2], rows: [
      ['2007-08', 'Bajaj Auto Ltd demerged into Bajaj Auto (new), Bajaj Finserv and BHIL', 'BHIL keeps the stakes; standalone cost stays at the demerger values'],
      ['Sep-2022', 'Bajaj Finserv splits its shares (₹5 to ₹1) and issues a 1:1 bonus', '62,314,214 shares became 623,142,140; no change in value'],
      ['Feb-Mar 2024', 'BHIL tenders 11.8 lakh shares in the Bajaj Auto buyback', '₹1,153 cr profit (FY24 standalone); 9.55 crore shares left'],
      ['Oct-Dec 2024', 'Holding companies re-rate across the market after the special call auction (SEBI, Jun-2024)', 'BHIL\'s discount narrows from ~56% to ~35% by December'],
      ['6-Jun-2025', 'Sells 1.04 crore Bajaj Finserv shares in a block deal', '₹1,995 cr raised to part-fund the insurance stakes'],
      ['12-Nov-2025', 'Applies to RBI to become an unregistered core investment company (CIC)', 'About ₹14,000 cr of financial investments sold over 15 months'],
      ['8-Jan-2026', 'Buys 17.56% each of Bajaj General and Bajaj Life from Allianz for ₹16,333 cr', '18.10% after the insurers bought back Allianz\'s last 3% on 12-Mar-2026'],
      ['Jan-Mar 2026', 'Share price falls from ₹11,328 (Dec-2025) to ₹8,746 (30-Mar-2026)', 'Discount back to 55%; Bajaj Finserv also fell 20% in the quarter'],
      ['Jul-2026', 'FY26 final ₹130 paid; Bajaj Auto pays ₹150 a share; BHIL stays out of the Bajaj Auto buyback', 'Net cash roughly unchanged'],
      ['15-Sep-2026', 'FY27 interim dividend ₹65 (record date 21-Sep-2026)', '₹723 cr; the 30-Sep price is ex-dividend'],
    ], source: 'Annual reports FY23-FY26; Business Today (23-Jun-2026, 15-Sep-2026); NSE closes' } },
    { callout: '**Why the history matters for valuation.** Our discount rule takes the median since April 2021. That window includes the 2024-25 holding-company re-rating, when BHIL traded at a 31-42% discount at four quarter-ends. We keep those quarters, as the rule says, and show the windows before and after separately in Valuation.' },
  ],
};
module.exports = { narrative, business, history };
