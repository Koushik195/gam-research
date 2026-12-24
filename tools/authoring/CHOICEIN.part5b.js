// Choice International report, part 5b: cross-checks (P/B, sum of the parts with NH's price, DCF), scenarios, peers, risks.
// Required by part5 before X is fully used there, so it reads only the shared context.
const X = require('./CHOICEIN.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, pbm, FM, HPB, FMB, pbNow, peNow, peSep, PR, drPe, drPb, BASE, OUT, sectorPb, pbAfter, shortName, rating, VAR, VAR2, VAR3, PB,
  buyBelow, sellAbove, ruleText, perTurn, epsSep28, bvSep28, epsCagr, P, Q1, NH, FY26, MB, brokingMark, nbfcBook, unalloc, advPat, advVal, sotp, sotpPs, impliedAdv, impliedAdvPe, nhPreMoneyPe, mcap, sh, price } = X;
const pb = mv('pb'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), BASE.includes(s) ? pc(drPe[s]) : `${pc(drPe[s])} (excluded)`, p.roe + '%']; };
const [b24, b25] = PB, mkt = VAR2[0], mgmt = VAR3[0], noNh = VAR3[1], noMove = VAR[9];
const ps = v => n0(v / sh);

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n2(bvSep28)} a share`, `${pbm.base}x (bull ${pbm.bull}x, bear ${pbm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check (not usable)', `15-year free cash flow after finance cost, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, '–', '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/B: Choice's own one-year-forward P/B has a median of ${n1(FMB.median)}x since Apr-2021 (middle half ${n1(HPB.p25)}-${n1(HPB.p75)}x; ${n1(pbNow)}x now on FY28E book); the same peers' P/B moved a median ${pc(sectorPb)}, which gives ${n1(pbAfter)}x → ${pbm.base}x and ₹${n0(pb.value)}, ${pctv(pb.vsTarget)} against the target. Our book understates value slightly: it does not include the gain Choice will book when NH's ₹${n0(NH.amountCr)} cr arrives (~₹17 a share). The DCF gives ₹${n0(dc.value)}: the engine treats the growing MTF and NBFC loan books and the advisory receivables as working capital, so free cash flow is negative for years. For a lender that is the wrong frame; we show it but do not use it.` },
  { h: 'Sum of the parts: what NH\'s price says' },
  { exhibit: { type: 'table', title: 'Sum of the parts, with NH\'s price for the broking arm', head: ['Part', 'Basis', '₹ crore', '₹ per share'], wide: [1], rows: [
    ['Broking and distribution (Choice Equity Broking)', `Choice's ${NH.choiceHoldingAsConverted}% as converted of the ₹${n0(NH.postMoneyCr)} cr post-money value at NH's ₹${NH.pricePerShare} a share (Jul-2026)`, n0(brokingMark), ps(brokingMark)],
    ['NBFC (Choice Finserv)', `1.0x FY26 segment net assets (segment ROE ~${n0(FY26.seg.nbfc.pbt * 0.75 / nbfcBook * 100)}%, below the cost of equity)`, n0(nbfcBook), ps(nbfcBook)],
    ['Advisory', `Choice's 90% of Sep-28E segment PAT (₹${n0(advPat)} cr) at our ${pem.base}x`, n0(advVal), ps(advVal)],
    ['Unallocated assets less liabilities', 'At book, Mar-2026 (AR note 44)', n0(unalloc), ps(unalloc)],
    { hl: true, cells: ['**Sum of the parts**', '', `**${n0(sotp)}**`, `**${n0(sotpPs)}**`] },
    ['Market value at ₹' + n1(price), `${n2(sh)} cr shares`, n0(mcap), n0(price)],
  ], source: 'NH deal terms (Business Today, Trade Brains, 9-Jul-2026); AR FY26 note 44 and MD&A; GAM Research. Stake and values are our arithmetic' } },
  { callout: `**Reading it.** NH paid a price that values the broking arm at ~${n0(nhPreMoneyPe)}x its FY26 segment profit after a 25% tax, before its money. If the market agrees with NH, the ₹${n0(mcap)} cr market value leaves ₹${n0(impliedAdv)} cr for the advisory arm, ~${n0(impliedAdvPe)}x our FY27E advisory profit, for a business that earns ~20% net margins on state-government contracts. On NH's price the group is worth ~₹${n0(sotpPs)} a share, below our target. A strategic buyer of a minority stake does not set the value of the whole, and NH may have paid less for a stake without control, so we treat this as a cross-check, not a method. It does say the market is paying far more for Choice's broking than a sophisticated buyer did.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `From ${pem.base}x to today's ${mkt.mult}x adds ~₹${n0((mkt.mult - pem.base) * perTurn)}`],
    ['Management\'s guide instead of our earnings', `+${n0(mgmt.tp - V.tp)}`, `Target ₹${n0(mgmt.tp)} (${mgmt.rating})`],
    ['NH\'s CCPS take no profit until conversion', `+${n0(noNh.tp - V.tp)}`, `Target ₹${n0(noNh.tp)} (${noNh.rating}); minorities stay ~10% of broking`],
    ['Post-break window (since Apr-2024)', `+${n0(b24.tp - V.tp)}`, `Target ₹${n0(b24.tp)} (${b24.rating}); since Apr-2025 ₹${n0(b25.tp)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow (after finance cost)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Value of operations', '{{dcf.ev|num}}'],
    ['Net cash at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Cost of equity ${n1(V.ke)}% (beta 1.2). Working capital (loan books and receivables) grows with revenue, so cash flow stays negative while growth is high; not used for the target` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Broking and wealth peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**Choice Intl**', n0(mcap), n0(A.sales[b]), `${n1(A.ebitdaMargin[b])}%`, n1(X.peNowOf('CHOICEIN')), `${pc(drPe.CHOICEIN)} (not used)`, n1(A.roe[b]) + '%'],
    ...BASE.map(peerRow), ...OUT.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Choice's row uses our share count and Screener's last P/E point before the as-of date. Groww listed in Nov-2025, so its "five-year median" covers under a year. Elsewhere we quote ${n1(X.trailingPe)}x on our TTM EPS, ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: real growth, rising minorities and a price that assumes the re-rating lasts; SELL at {{dcf.tp|inr}}`,
  blocks: [
    { callout: `**What you are buying:** a small, fast-growing group: a retail broker with ${n1(P.dematLakhQ1)} lakh demat accounts and ₹${n0(P.brokingAumCrQ1)} cr of client assets, a state-government consulting business with a ₹${n0(P.orderBookCr.Q1FY27)} cr order book, and an ₹${n0(P.nbfcBookCrQ1)} cr MSME lender. EPS to owners should grow ~${Math.round(epsCagr)}% a year FY26-29E; slower than the business, because minorities take a rising share.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, against ${n1(FM.median)}x over five years and ${pem.base}x by our rule. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** if the market keeps paying today's ${mkt.mult}x, the value is ₹${n0(mkt.tp)} (${mkt.rating}); on the post-break window since Apr-2024 it is ₹${n0(b24.tp)} (${b24.rating}). With no sector move it is ₹${n0(noMove.tp)}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The market keeps paying 50-70x', 'Medium', `It has for two years: forward P/E median ${n1(X.HPE24.med)}x since Apr-2024; target ₹${n0(b24.tp)} on that window`],
      ['FY28 PAT grows 50%, as guided', 'Low-medium', `NH money deployed in MTF and IPPB clients; target ₹${n0(mgmt.tp)} on the guide at our multiple`],
      ['Advisory converts its order book faster', 'Medium', `Order book ₹${n0(P.orderBookCr.Q1FY27)} cr, +33% YoY; ~20% net margin`],
      ['NH\'s CCPS do not share profit before conversion', 'Medium', `Target ₹${n0(noNh.tp)}; the terms were not disclosed by our as-of date`],
    ], source: 'Q1FY27 deck and call; NH deal reports; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['De-rating towards peers', 'Medium', `At the brokers' ~20-25x trailing the stock would be worth a third of today's price; bear case {{scen.bear.tp|inr}}`],
      ['State-government payment delays', 'Medium', 'Receivables ₹437 cr at Mar-2026 (140 debtor days); credit-loss charges rise'],
      ['NBFC asset quality', 'Medium', `GNPA ${P.nbfcGnpaQ1}%, NNPA ${P.nbfcNnpaQ1}% at Jun-2026, both rising`],
      ['Further dilution at subsidiary level', 'Low-medium', 'Two 10% issues to directors in 2025; another would cut owners\' share again'],
      ['Market volumes and SME IPOs slow', 'Medium', 'Broking and investment-banking fees fall; F&O rules already cut industry volumes'],
    ], source: 'Company filings; AR FY26; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**Post-break windows (flagged):** since Apr-2024 ₹${n0(b24.tp)}, since Apr-2025 ₹${n0(b25.tp)}; both BUY. **Biggest swing factor:** whether the multiple the market has paid since 2024 is the new normal (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Demat accounts', v: `${n1(P.dematLakhQ1)} lakh`, d: 'Jun-2026, +13% YoY' },
      { k: 'Order book', v: `₹${n0(P.orderBookCr.Q1FY27)} cr`, d: 'advisory, Jun-2026' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median since Apr-2021 ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year, to owners' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
