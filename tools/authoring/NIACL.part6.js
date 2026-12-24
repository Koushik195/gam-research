// New India Assurance report, part B-6: valuation (P/B primary; residual income and P/E cross-checks; sensitivities; scenarios).
const X = require('./NIACL.ctx');
const { MU, V, SC, F, B, PB, RI, PEX, AS, n0, n1, n2, price, bookT, mult, S5, NM, up, chg, ratingFor, ruleText, rating, buyBelow, sellAbove, nseAfterTax, nsePs, adjJun26, bvJun26 } = X;
const VA = AS.valuation, ke = V.ke;
const pctRow = r => [NM[r.s], n2(r.cur), n2(r.med), `${r.move >= 0 ? '+' : '−'}${n1(Math.abs(r.move))}%`];
const sensRows = S5.map((s, i) => [i === 0 ? `**${s.t}**` : s.t, `${n2(s.med)}x`, `${s.f >= 0 ? '+' : '−'}${n1(Math.abs(s.f))}%`, `${s.m}x`, `₹${n1(s.b)}`, `₹${n0(s.tp)}`, `${chg(up(s.tp))} · ${ratingFor(up(s.tp))}`]);
const nseTp = Math.round((V.tp + nseAfterTax[0]) / 5) * 5;
const beMult = price / bookT;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${mult}x Sep-28E book gives {{dcf.tp|inr}}, {{dcf.upside|chg}}; SELL`,
  blocks: [
    { h: 'Method: price to book, on reported net worth' },
    { p: `None of the three brokers counted by LSEG discloses a method in a source we could read. We value New India the way the market quotes it, on price to book (P/B), for three reasons: profit is too volatile for P/E (EPS ₹1.0 in FY22, a loss in Q1FY27, trailing P/E above 100x in 2022-23); book value is mostly investments marked or held at cost; and the company's ROE is far below its cost of equity, so earnings-based methods give very low values (residual income below). Book is the company's net worth, without the ₹16,054 cr fair value change account (FVCA); the "with unrealised gains" form is a sensitivity. The target applies the multiple to Sep-28E book per share (half FY28E, half FY29E): ₹${n1(bookT)}.` },
    { h: `Deriving the multiple: ${mult}x` },
    { exhibit: { type: 'table', title: 'Deriving the target multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own forward P/B since Apr-2021', `Median ${n2(MU.HPB.med)}x over ${MU.HPB.n} points (25th-75th percentile ${n2(MU.HPB.p25)}-${n2(MU.HPB.p75)}x; range ${n2(MU.HPB.min)}-${n2(MU.HPB.max)}x). Book does not collapse, so no trough years are removed`, `${n2(MU.HPB.med)}x`],
      ['2. Sector move', `Five listed insurers' P/B at 30-Sep-2026 vs their own medians over the same window: median ${n1(MU.PB.f)}% (table below). ICICIGI and GICRE are the only non-life names with the history; widened to the life insurers under the thin-peer rule (STARHEALTH's set note)`, `× (1 ${MU.PB.f < 0 ? '−' : '+'} ${n1(Math.abs(MU.PB.f))}%) = ${n2(MU.HPB.med * (1 + MU.PB.f / 100))}x`],
      ['Rounded (to 0.05x)', 'House rule: own median × sector move, to the nearest 0.05x', `**${mult}x**`],
      ['3. Growth and returns', `ROE ${n1(F.roe[0])}-${n1(F.roe[2])}% in FY27-29E against a cost of equity of ${n1(ke)}%: justified P/B on a sustainable 7% ROE is ${n2((7 - VA.terminalGrowth) / (ke - VA.terminalGrowth))}x`, 'Supports a multiple below 1x; not used in the base (house rule uses the own median and sector move)'],
      ['4. Peers', 'GIC Re 0.78x book (ROE 14.6%); private insurers 3.6-5.2x with ROE 3.5-17.8%', 'New India\'s 1.18x book on 4-6% ROE is not cheap against GIC Re'],
      ['5. Where the stock is', `${n2(MU.nowPb)}x 12-month forward (Sep-27E) book at ₹${n0(price)}; it re-rated ${n1(MU.OWN.move)}% against its own median while the set fell`, `The price needs ${n2(beMult)}x to hold`],
    ], source: 'NIACL.mult.js (Screener.in prices and book; NSE closes 30-Sep-2026; audited book; GAM forecasts)' } },
    { pair: [
      { type: 'table', title: `P/B move of the insurance set (window from 1-Apr-2021)`, head: ['Peer', 'P/B 30-Sep-26', 'Own median', 'Move'], rows: [...MU.PB.rows.map(pctRow), { hl: true, cells: ['**Median**', '', '', `**${n1(MU.PB.f)}%**`] }, ['New India (not used)', n2(MU.OWN.cur), n2(MU.OWN.med), `+${n1(MU.OWN.move)}%`]], source: 'Screener.in exact book value series (trailing book, Screener\'s definition, which for New India includes the shareholders\' FVCA; same basis for every row); NSE closes' },
      { type: 'hbar', title: 'Target and cross-checks against the price', unit: '₹ per share (base case)', x: ['P/B (target)', 'Residual income', 'P/E', 'Share price'], series: [{ name: 'Value', values: [Math.round(PB.value), Math.round(RI.value), Math.round(PEX.value), price], fmt: 'inr' }], labels: 'all', highlight: 'P/B (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/B**', '**Target**', `Book value Sep-28E ₹${n1(bookT)}`, `${mult}x (bull ${PB.multiple.bull}x, bear ${PB.multiple.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['Residual income', 'Cross-check', `Book FY27E; ROE fading to ${VA.sustainableRoe}%; Ke ${n1(ke)}%`, '–', '{{dcf.blend.methods.1.value|num}}', `${n0(RI.vsTarget)}%`, '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['P/E', 'Cross-check', `EPS Sep-28E ₹${n1(PEX.metric)}`, `${PEX.mult}x (own median ${n1(MU.FM.median)}x after the trough rule × non-life move ${n1(MU.PE.f)}%)`, '{{dcf.blend.methods.2.value|num}}', `${n0(PEX.vsTarget)}%`, '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**Both cross-checks are lower than the target.** Residual income says a business earning 4-7% on equity that costs ${n1(ke)}% is worth well below book; the P/E check on our low FY28-29E earnings agrees. The market has never priced New India on its earnings; it prices the balance sheet, which is why P/B is the primary method and these are cross-checks only.` },
    { h: 'Sensitivities: what moves the value' },
    { exhibit: { type: 'table', title: 'Value under other multiple derivations (₹ per share)', head: ['Derivation', 'Own median', 'Move', 'Multiple', 'Book', 'Value', 'vs price · rating'], wide: [0], rows: [
      ...sensRows,
      ['Base + NSE stake at the press valuation, after 12.5% capital-gains tax (cost not known; IPO not priced by 30-Sep)', '', '', '', '', `₹${n0(nseTp)}`, `${chg(up(nseTp))} · ${ratingFor(up(nseTp))}`],
    ], source: 'NIACL.mult.js; NSE stake from tradebrains.in (09-Sep-2026) and Reuters (02-Sep-2026)' } },
    { p: `**The rating rests on the sector move.** On the rule, the base, the non-life-only set, the five-year window and the adjusted-book form all give SELL (₹${S5[3].tp}-${S5[1].tp}). Only views the rule does not allow (no sector move ₹${S5[4].tp}; New India's own re-rating ₹${S5[5].tp}) or the NSE stake at its full press valuation (₹${n0(nseTp)}) reach HOLD. Breakeven: the price needs ${n2(beMult)}x Sep-28E book.` },
    { h: 'Scenarios' },
    { exhibit: { type: 'table', title: 'Bull, base and bear', head: ['', 'Bear', 'Base', 'Bull'], rows: [
      ['What has to happen', SC.bear.narrative, `Combined ratio ${n0(F.combinedRatio[0])}% → ${n0(F.combinedRatio[2])}%; GWP +6-9%; investment yield 8.7-8.9%`, SC.bull.narrative],
      ['FY28E EPS (₹)', n1(SC.bear.eps[1]), n1(F.eps[1]), n1(SC.bull.eps[1])], ['FY28E combined ratio (%)', n1(SC.bear.combinedRatio[1]), n1(F.combinedRatio[1]), n1(SC.bull.combinedRatio[1])],
      ['P/B multiple', `${PB.multiple.bear}x`, `${mult}x`, `${PB.multiple.bull}x`],
      { hl: true, cells: ['**Value (₹)**', '**{{scen.bear.tp|inr}}**', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**'] }, ['vs price', '{{scen.bear.upside|chg}}', '{{dcf.upside|chg}}', '{{scen.bull.upside|chg}}'],
    ], source: 'GAM Research' } },
    { callout: `**${rating}.** ${ruleText} On our ₹${V.tp} target, the stock would be a HOLD below ₹${sellAbove} and a BUY below ₹${buyBelow}. At the as-of price it trades at ${n2(price / bvJun26)}x June-2026 book and ${n2(price / adjJun26)}x adjusted book.` },
  ],
};
module.exports = { valuation };
