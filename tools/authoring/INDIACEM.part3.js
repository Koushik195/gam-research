// India Cements report, part 3: the volume build (volume × revenue per tonne, EBITDA per tonne), the UltraTech relationship
// and non-core assets, moat.
const X = require('./INDIACEM.ctx');
const { F, QS, Q1, bld, EPT, MULT, shares, n0, n1, yr, AHFS, ULT } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perT = v => n0(v * volSep / 10); // ₹ cr of Sep-28E EBITDA per ₹v/t
const perSh = v => n0(v * volSep / 10 * MULT.base / shares); // ₹ a share per ₹v/t at the base multiple

const cement = {
  id: 'cement', nav: 'Cement economics', kicker: 'The core business', title: `EBITDA per tonne is the story: −₹${n0(-EPT.FY25)} in FY25, ₹${n0(EPT.FY26)} in FY26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27; we use ₹${bld.map(r => n0(r.ept)).join(' / ')}`,
  blocks: [
    { p: `We forecast India Cements as one consolidated business: sales volume × revenue per tonne, and EBITDA = volume × EBITDA per tonne (Screener operating profit, before other income). Volume: ${n1(bld[0].vol)} MT in FY27E (+${n1((bld[0].vol / yr('FY26').salesMt - 1) * 100)}%), ${n1(bld[1].vol)} MT in FY28E and ${n1(bld[2].vol)} MT in FY29E as 17.55 MTPA (after the 2.8 MTPA grinding expansion) fills to ~79%. Revenue per tonne is now ex-factory: ₹3,950 in Q1FY27 against ₹4,292 for FY26, when freight was still in revenue; we use ₹${bld.map(r => n0(r.nsr)).join(' / ')}. EBITDA per tonne: ₹${n0(EPT.FY26)} in FY26, ₹${n0(Q1.ebitdaPerT)} in Q1FY27; UltraTech expects a softer Q2 and the capex benefits from Jan-Mar 2027, in full from Q4FY28.` },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne by quarter: negative in FY25, ₹605 in Q1FY27', unit: '₹ per tonne (Screener basis)', x: QS.map(q => q.q), series: [{ name: '₹/t', values: QS.map(q => q.ebitdaPerT), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ domestic cement volume (company; MOFSL for some quarters)' },
      { type: 'column', title: 'Our EBITDA per tonne vs the targets people quote', unit: '₹ per tonne, FY28E', x: ['GAM (own books)', 'MOFSL', 'GAM + ~₹200 at UltraTech', 'UltraTech goal (Q4FY28)', 'ICICI Securities'], series: [{ name: '₹/t', values: [bld[1].ept, 750, bld[1].ept + 200, 1000, 1000], fmt: 'num' }], labels: 'all', source: 'MOFSL (19-Jul-2026); UltraTech Q4FY26 and Q1FY27 calls; ICICI Securities via Business Standard (11-Dec-2025, ">₹1,000 by FY28"); GAM' },
    ] },
    { exhibit: { type: 'table', title: 'The volume build (checked against the model)', head: ['', 'FY25', 'FY26', ...F.years], rows: [
      ['Sales volume (MT)', ...['FY25', 'FY26'].map(f => n1(yr(f).salesMt)), ...bld.map(r => n1(r.vol))],
      ['Revenue per tonne (₹; ex-factory from FY27)', ...['FY25', 'FY26'].map(f => n0(yr(f).revPerT)), ...bld.map(r => n0(r.nsr))],
      ['Revenue from operations (₹ cr)', ...['FY25', 'FY26'].map(f => n0(yr(f).sales)), ...bld.map(r => n0(r.rev))],
      ['EBITDA per tonne (₹, Screener basis)', ...['FY25', 'FY26'].map(f => n0(yr(f).ebitdaPerT)), ...bld.map(r => n0(r.ept))],
      { hl: true, cells: ['**EBITDA (₹ cr)**', ...['FY25', 'FY26'].map(f => `**${n0(yr(f).screenerEbitda)}**`), ...bld.map(r => `**${n0(r.ebitda)}**`)] },
    ], source: 'AR FY26 (volumes), Screener.in; GAM estimates.' } },
    { exhibit: { type: 'table', title: 'Sensitivity: what moves the value', head: ['Change', 'Sep-28E EBITDA', `Value per share at ${MULT.base}x`], rows: [
      ['EBITDA per tonne ±₹100', `±₹${perT(100)} cr`, `±₹${perSh(100)}`],
      ['UltraTech leaves the ~₹200/t it books with India Cements', `+₹${perT(200)} cr`, `+₹${perSh(200)}`],
      ['Realisation ±1% (~₹40/t) with costs unchanged', `±₹${perT(40)} cr`, `±₹${perSh(40)}`],
      ['Volume ±1 MT (at ~₹770/t)', `±₹${n0(77)} cr`, `±₹${n0(77 * MULT.base / shares)}`],
      ['Multiple ±1x', '–', `±₹${n0(X.ebSep / shares)}`],
    ], source: 'GAM Research' } },
    { callout: `**Our view:** ₹${n0(bld[1].ept)}/t in FY28E is ₹${n0(bld[1].ept - Q1.ebitdaPerT)} above Q1FY27, most of it from the capex (preheaters, coolers, WHRS, renewable power) that UltraTech sizes at a further ~₹200/t, plus operating leverage on +10% a year of volume. We stay below UltraTech's ₹1,000 because ~₹200/t of the economics on this volume is booked at UltraTech today and the full capex benefit arrives only in Q4FY28. Each ₹100/t is worth ~₹${perSh(100)} a share.` },
  ],
};

const parent = {
  id: 'parent', nav: 'UltraTech & non-core assets', kicker: 'The parent', title: 'UltraTech is customer, supplier, brand owner and banker; the split of the turnaround is set inside the group',
  blocks: [
    { p: `**The arrangement.** Shareholders approved related-party transactions with UltraTech of up to ₹6,347 cr (postal ballot, 26-Jun-2025); FY26 transactions were ₹2,769 cr: sales of cement, clinker and other goods to UltraTech ₹2,472.70 cr, purchases (clinker, US coal, slag, gypsum, limestone, fly ash, spares) ₹273.22 cr, services ₹16 cr, plus corporate guarantees, shared staff and inter-corporate deposits (AR FY26, AOC-2 and note 37.8). UltraTech's CFO described it as a tolling-type arrangement: India Cements "manufactures and sells the UltraTech brand, but does not carry any direct marketing and distribution costs", UltraTech "charge[s] a markup per bag on ICL volumes", and "there is INR200 of EBITDA per ton on India Cements volume, which is sitting in UltraTech books" (27-Apr-2026). The mark-up and the transfer prices are not disclosed.` },
    { p: `**Why it matters for valuation.** UltraTech's goal of "₹1,000 per tonne for India Cements" (20-Jul-2026) is almost certainly on the group's view of the volume, including the part it books itself. A minority holder owns only what stays in India Cements' accounts. We model that (₹${bld.map(r => n0(r.ept)).join(' / ')}). If UltraTech moved the mark-up in either direction, India Cements' EBITDA would move with it; the audit committee approves the transactions and the board says they are at arm's length, but the terms cannot be tested from outside.` },
    { p: `**Merger.** No scheme to merge India Cements into UltraTech existed on 30-Sep-2026. Asked directly on 20-Jul-2026, the CFO said the capex and the land sales come first, "Q4 '28 or maybe a quarter earlier". With no swap ratio, we cannot value India Cements on UltraTech shares (as we did for ACC on its swap into Ambuja). For reference, UltraTech traded at ${n1(ULT.fwdEv)}x FY28E EBITDA on our published UltraTech numbers at the 30-Sep close (target ₹${n0(ULT.tp)}); our ${MULT.base}x for India Cements is ${MULT.base > ULT.fwdEv ? 'above' : 'below'} that, because India Cements' own post-turnaround history is higher than the parent's current multiple.` },
    { exhibit: { type: 'table', title: 'Non-core assets and legacy items, and how we treat them', head: ['Item', 'What we know', 'How we value it'], wide: [1, 2], rows: [
      ['Assets held for sale (incl. Industrial Chemicals & Monomers, 98.59%)', '₹127.92 cr at book (Mar-26) after a ₹47 cr impairment in FY26', `Added at book: +₹${n0(AHFS.base)} cr (₹${n0(AHFS.base / shares)} a share)`],
      ['Surplus land parcels', '₹200-250 cr realised by Jan-2026; "up to INR500 crores minimum" more expected from "a couple of big land parcels" (Q3FY26 call)', `Bull case adds ₹${n0(AHFS.bull)} cr in place of book; base adds nothing beyond held-for-sale assets`],
      ['Indonesian / Singapore coal subsidiaries', 'PT Adcoal sold (Dec-2025); PT Coromandel Minerals and Raasi Minerals remain, small', 'Inside net debt at book'],
      ['Enforcement Directorate attachment (PMLA, 2015)', '₹120.34 cr: a Hyderabad property, 246 acres in Anantapur, Trinetra preference shares and Coromandel Sugars debentures; sub judice', 'Not deducted; blocks some land sales'],
      ['CCI cartel penalty', '₹187.48 cr; Supreme Court appeal admitted (2018), 10% deposited', 'Not deducted (house practice); ~₹6 a share'],
      ['Chennai Super Kings', 'Moved out of the company years ago; ceased to be a related party on 25-Dec-2024', 'No value: India Cements owns no stake'],
    ], source: 'AR FY26 (notes 37.2, 37.4, 37.8, exceptional items, AOC-1); UltraTech Q3FY26 call (24-Jan-2026)' } },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: borrowed from the parent; none of its own',
  blocks: [
    { verdicts: [
      ['Brand', 'Borrowed', 'All volume under the UltraTech brand since Mar-2026; UltraTech called the old brands "B or C category".', 'The premium belongs to UltraTech, which charges for it.'],
      ['Cost position', 'Weak, improving', 'Old 4/5-stage preheaters, ~13% green power, power 78 kWh/t; ₹2,014 cr of modernisation under way.', 'Costs should fall ~₹200/t by FY28 (UltraTech).'],
      ['Regional position', 'Moderate', 'Eight integrated plants in Tamil Nadu, Andhra Pradesh, Telangana and Rajasthan; ~2% of national capacity.', 'Now part of the South\'s largest system.'],
      ['Pricing power', 'Weak (its own)', 'Realisation +8% since Q4FY25, all of it after the brand switch.', 'Prices are UltraTech\'s decision.'],
      ['Returns', 'Weak', 'ROCE −5% to 7% in FY21-FY26 (Screener); book inflated by ₹5,303 cr of land revaluation.', 'Far below the cost of capital.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 presentation; UltraTech Q1FY27 call; Screener.in' },
    { callout: '**Honest verdict:** no moat of its own. What India Cements has is a parent with the strongest brand and the lowest costs in Indian cement, which is a real advantage for its earnings, but one it rents rather than owns.' },
  ],
};

module.exports = { cement, parent, moat };
