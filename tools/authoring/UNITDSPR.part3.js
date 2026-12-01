// United Spirits report, part 3: Prestige & Above, Popular, RCB (valued separately), and the parent (Diageo).
const X = require('./UNITDSPR.ctx');
const { C, D, F, AS0, n0, n1, pc, SQ, sq, sa, LINES, Q1S, Q1C, FY26, FY25, RCB_PS, RCB_NET, rcbTax, RCB_PS_ECON, SHARES } = X;
const L = AS0.businessLines, a26 = sa('FY26'), R = AS0.rcb;
const yoy = (q, k) => { const i = SQ.findIndex(r => r.q === q); return i >= 4 ? (SQ[i][k] / SQ[i - 4][k] - 1) * 100 : null; };
const Q = SQ.slice(4).map(r => r.q);

const pa = {
  id: 'pa', nav: 'Prestige & Above', kicker: 'Segment', title: `Prestige & Above (90% of sales): +${n1((a26.paNsv / sa('FY25').paNsv - 1) * 100)}% in FY26, +10.1% in Q1FY27 on price/mix; volumes need Maharashtra to lap and Karnataka, the FTA and McDowell's No.1 to work`,
  blocks: [
    { p: `P&A net sales were ₹${n0(a26.paNsv)} cr in FY26 on 54.2 mn cases (₹${n0(a26.paNsv / a26.paVol * 1e4)} a case). Growth has been driven by price and mix (FY26: volume +2.6%, price/mix +5.9%), with the top end (Scotch, Smirnoff flavours, Signature) growing fastest. Q1FY27 was the cleanest read of the underlying trend: reported P&A volume −1.3% and value +10.1%, but excluding Maharashtra volume +6.4% and value +14.8%; price/mix 11.4% reported, 8.4% excluding the Maharashtra mix effect. Management keeps its medium-term algorithm of 5-6% P&A volume and 6-7% price/mix, and says H2FY27 volumes will "definitely" beat H1 as Maharashtra laps and Karnataka's price cuts lift volumes.` },
    { pair: [
      { type: 'column', title: 'P&A volume and net sales growth by quarter', unit: 'YoY (%), standalone', x: Q, series: [{ name: 'Volume', values: Q.map(q => Math.round(yoy(q, 'paVol') * 10) / 10), fmt: 'pct' }, { name: 'Net sales', values: Q.map(q => Math.round(yoy(q, 'paNsv') * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Company releases (Q2 derived)' },
      { type: 'line', title: `P&A net sales per case: ₹${n0(sq('Q1FY25').paNsv / sq('Q1FY25').paVol * 1e4)} (Q1FY25) to ₹${n0(Q1S.paNsv / Q1S.paVolK * 1e4)} (Q1FY27)`, unit: '₹ per case, standalone', x: SQ.map(r => r.q), series: [{ name: 'P&A realisation', values: SQ.map(r => Math.round(r.paNsv / r.paVol * 1e4)), fmt: 'num' }], labels: 'ends', source: 'Company releases' },
    ] },
    { exhibit: { type: 'table', title: 'Our P&A build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Volume (mn cases)', n1(a26.paVol / 1000), ...LINES.map(r => n1(r.paVol)), 'Q1 −1.3%; H2 +6-7% on easy bases; then guidance-low 5%'],
      ['  growth', '+2.6%', ...L.pa.volumeGrowth.map(g => pc(g)), ''],
      ['Price/mix', '+5.9%', ...L.pa.realisationGrowth.map(g => `+${g}%`), 'Maharashtra mix effect fades; Karnataka and FTA price cuts; CFO: pricing peak passed'],
      { hl: true, cells: ['**P&A net sales (₹ cr)**', `**${n0(a26.paNsv)}**`, ...LINES.map(r => `**${n0(r.paRev)}**`), `**+${n1((LINES[0].paRev / a26.paNsv - 1) * 100)}% in FY27E (management: double digit)**`] },
      ['Share of net revenue', `${n1(a26.paNsv / FY26.netRevenue * 100)}%`, ...LINES.map((r, i) => `${n1(X.paShare(i))}%`), ''],
    ], source: 'Company releases; GAM estimates (assumptions.json businessLines)' } },
    { callout: '**Three swing factors.** (1) **UK FTA:** a 7-9% consumer price cut on bottled-in-origin Scotch from ~October and cheaper Scotch and malt for Indian-bottled brands; USL, home of India\'s No.1 Scotch by volume (Black & White), should gain, but every importer gets the same duty cut and the rupee has given back part of it. (2) **Karnataka** (6-7% of P&A value): prices down 10-15% from May-2026; management expects volumes to more than compensate. (3) **McDowell\'s No.1**, the flagship lower-prestige whisky (a ₹1,000 cr+ trademark), relaunched with a new liquid and bottle in UP, Rajasthan and Haryana; it decides whether lower prestige stops leaking share.' },
  ],
};

const popular = {
  id: 'popular', nav: 'Popular', kicker: 'Segment', title: `Popular (8% of sales): managed for cash; Q1FY27 −17.5% as Maharashtra Made Liquor and Karnataka's new slabs squeeze it`,
  blocks: [
    { p: `Popular brands (McDowell's rum and brandy, regional whiskies) sold 10.7 mn cases and ₹${n0(a26.popNsv)} cr in FY26 at ~₹${n0(a26.popNsv / a26.popVol * 1e4)} a case, less than half the P&A realisation and at much lower margins. USL has been exiting the segment deliberately (32 brands sold in FY23-24). Two policy hits arrived in a year: Maharashtra's MML category (~0.8-1.0 mn cases a month, stable) took the low end of a large state, and Karnataka's new excise slabs raised popular prices while cutting premium ones. Q1FY27: volume −14.1%, net sales −17.5%. We model −10% volume and −3% realisation in FY27E, then stabilisation. Popular is now too small (₹${n0(LINES[0].popRev)} cr in FY27E, ${n1(LINES[0].popRev / LINES[0].rev * 100)}% of revenue) to move the group much; its decline flatters mix.` },
    { exhibit: { type: 'column', title: 'Popular volume by quarter: down 14% in Q1FY27', unit: 'Thousand cases, standalone', x: SQ.map(r => r.q), series: [{ name: 'Popular volume', values: SQ.map(r => r.popVol), fmt: 'num' }], labels: 'all', source: 'Company releases (Q2 derived)' } },
  ],
};

const rcb = {
  id: 'rcb', nav: 'RCB: sold, valued separately', kicker: 'Non-core asset', title: `Royal Challengers Bengaluru: sold for ₹${n0(R.consideration)} cr in cash; worth ₹${n0(RCB_PS)} a share after tax; CCI approved, BCCI pending at 30-Sep-2026`,
  blocks: [
    { p: `RCSPL owns the Royal Challengers Bengaluru franchises in the IPL (champions in 2025) and the WPL. It earned revenue of ₹${FY26.rcbRevenue} cr and a profit of ₹${FY26.rcbPat} cr in FY26 (₹${FY25.rcbRevenue} cr / ₹${FY25.rcbPat} cr in FY25; ₹635 cr / ₹222 cr in FY24, when the new IPL media-rights cycle lifted central income). On 24-Mar-2026, after a strategic review announced on 5-Nov-2025 ("valuable and strategic, but non-core"), USL agreed to sell 100% to a consortium of the Aditya Birla Group, the Times Group, Bolt Ventures and Blackstone's BXPE for ₹${n0(R.consideration)} cr in cash, subject to adjustments; an amended agreement (11-May-2026) changed the buying entities (adding ICONIQ). The Competition Commission approved the deal; on the 23-Jul-2026 call the CFO expected BCCI approval "in the next 60 to 90 days" and completion in "September, October". RCSPL paid USL a ₹150 cr dividend in Q1FY27, described as the last. The 4-Jun-2025 stampede at the title celebration, which caused deaths and injuries, led to FIRs, a judicial inquiry and a BCCI ombudsman notice; USL says it does not foresee a financial impact and has given buyers indemnities it does not expect to cost much.` },
    { exhibit: { type: 'table', title: 'What RCB is worth to United Spirits shareholders', head: ['', '₹ crore', '₹ per share', 'Basis'], wide: [3], rows: [
      ['Consideration', n0(R.consideration), n1(R.consideration / SHARES), 'SPA of 24-Mar-2026 (AR FY26 note 42)'],
      ['Less: cost of investment', n0(-R.costOfInvestment), '', 'Standalone investment in RCSPL'],
      ['Less: capital losses set off', n0(-R.capitalLossesUsed), '', '₹214 cr recognised + ₹158 cr unrecognised long-term capital losses (AR FY26 note 30)'],
      ['Taxable gain', n0(R.consideration - R.costOfInvestment - R.capitalLossesUsed), '', ''],
      ['Capital-gains tax at 14.3%', n0(-rcbTax), n1(-rcbTax / SHARES), '12.5% long-term rate + 10% surcharge + 4% cess (section 115BAA company)'],
      { hl: true, cells: ['**Net proceeds**', `**${n0(RCB_NET)}**`, `**${n1(RCB_PS)}**`, `**On 72.735 cr shares in issue (₹${n1(RCB_PS_ECON)} on the 71.0 cr outside the USL Benefit Trust)**`] },
      ['Street', '', '180-250', 'JM Financial ₹180 (tax-adjusted); Nirmal Bang ₹196; Motilal Oswal ₹250 incl. other non-core assets (Jan-2026)'],
    ], source: 'Exchange filing (24-Mar-2026); AR FY26 notes 30, 42; broker notes; GAM Research' } },
    { callout: `**How we treat it.** RCB is excluded from our forecasts (it is a discontinued operation) and from the multiple history after the sale agreement; we add the net proceeds of ₹${n0(RCB_PS)} a share to the core value, as the street does. We do not discount for the pending BCCI approval (the buyers include the Aditya Birla and Times groups and the deal has passed the competition regulator), nor add interest on the cash or deduct deal costs (₹17 cr booked in FY26) and SPA adjustments, which are not disclosed. If the board pays the money out, shareholders receive ~₹${n0(RCB_PS)} a share (Diageo ~₹${n0(RCB_NET * 0.5667)} cr); if it keeps it, the cash earns ~₹${n0(RCB_NET * 0.0675 * 0.745 / SHARES)} a share a year after tax.` },
  ],
};

const parent = {
  id: 'parent', nav: 'The parent: Diageo', kicker: 'Parent', title: 'Diageo: 56.7% owner, brand supplier and dividend taker; it charges little royalty, but sets the price of the Scotch and imported brands USL buys',
  blocks: [
    { p: `Diageo plc controls USL through Diageo Relay BV (~55.88%; 56.67% for the promoter group) and runs it as Diageo India. Unlike Unilever at HUL, Diageo does not take a large royalty: royalty expense was only ₹17 cr in FY26 (₹11 cr in FY25), mostly to Diageo North America. The economic flows run through trade: USL bought ₹656 cr of raw materials (bulk Scotch, malt) and ₹768 cr of finished goods (imported brands) from Diageo Brands BV in FY26 (₹470 cr / ₹547 cr in FY25), ~11% of net sales, at prices Diageo sets, plus ₹46 cr of services. Diageo received ₹732 cr of dividends in FY26. Related-party transactions are approved by the audit committee, which is independent-led; in FY26 Diageo Scotland covered ₹113 cr of customs duty after finding it had under-invoiced bulk spirits to USL in Oct-2019 to Jul-2025.` },
    { exhibit: { type: 'table', title: 'Money flows between United Spirits and Diageo (₹ crore)', head: ['Flow', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Raw materials bought from Diageo Brands BV', '470', '656', 'Bulk Scotch and malt for Indian-bottled brands; duty falls under the FTA'],
      ['Finished goods (stock-in-trade) from Diageo Brands BV', '547', '768', 'Imported (bottled-in-origin) brands'],
      ['Royalty expense to Diageo companies', '11', '17', '0.1% of net sales'],
      ['Other services received', '43', '46', 'Mainly Diageo Great Britain'],
      ['Dividends paid to Diageo Relay BV', '203', '732', 'Rises with the payout'],
    ], source: 'AR FY26 consolidated note 37 (related-party transactions)' } },
    { callout: '**What it means for minorities.** The risk is not a royalty step-up but transfer pricing on imported Scotch and brands, and Diageo\'s choice of which brands USL owns (Indian whiskies) versus distributes (global brands). The FTA lowers the duty on those imports; who keeps the saving (consumer, USL or Diageo through prices) is worth watching. The RCB proceeds are the other test: Diageo would receive ~57% of any special dividend.' },
  ],
};

module.exports = { pa, popular, rcb, parent };
