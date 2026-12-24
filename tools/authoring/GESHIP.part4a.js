// GE Shipping report, part 4a: valuation blocks after the derivation: sector factor table, regime-break check, forward P/B
// charts, sensitivities (incl. the ex-cash form), the NAV cross-check, how firm the rating is, scenarios and the DCF.
const X = require('./GESHIP.ctx');
const { V, F, SC, AS, n0, n1, n2, pc1, ASOF_TXT, price, rating, buyBelow, sellAbove, tpBuy, tpSell, pbForBuy, pbForSell, pbImplied, pbTrail, bvSep28, ncSep28, pbMult, MULT, HPB, PB5, PBPOST, PE5, OWNPB5, SCI5, SENSV, EXCASH, NAVX, NOM, medTp, shortName, ALL, pbLong, mv, ratingFor, HEX, exBookSep28, exMult, cashNow, SH } = X;
const mrow = (r, s) => r.rows.find(x => x.s === s) || {};
const sb = c => SC[c].blend.methods.find(m => m.key === 'pb');
const nomUp = (medTp / price - 1) * 100;

const factorTable = { exhibit: { type: 'table', title: 'The sector factor, peer by peer (30-Sep-2026 close vs each name\'s own five-year median; P/B on exact published book)', head: ['Name', 'P/B now', 'P/B five-year median', 'P/B move', 'Since Apr-2023', 'P/E move', 'EV/EBITDA move'], rows: [
  ...PB5.rows.map(r => { const pe = mrow(PE5, r.s); return [shortName(r.s), n2(r.cur), n2(r.med), pc1(r.move), pc1(mrow(PBPOST, r.s).move), pe.move != null ? pc1(pe.move) : '–', pe.moveEv != null ? pc1(pe.moveEv) : '–']; }),
  { hl: true, cells: ['**Factor: median of the 13**', '', '', `**${pc1(PB5.f)}**`, `**${pc1(PBPOST.f)}**`, `**${pc1(PE5.pe)}**`, `**${pc1(PE5.ev)}**`] },
  ['SCI (sensitivity, not in the set)', n2(SCI5.cur), n2(SCI5.med), pc1(SCI5.move), pc1(X.SCIPOST.move), '–', '–'],
  ['GE Shipping itself (not used)', n2(OWNPB5.cur), n2(OWNPB5.med), pc1(OWNPB5.move), '–', '–', '–'],
], source: `P/B: weekly NSE closes ÷ the latest book value per share published by each date (Screener.in), close on ${ASOF_TXT}; GAM Research (GESHIP.mult.js, the method of NHPC.mult.js). P/E and EV/EBITDA moves: the PLAYBOOK §7c set (−6.4% / −1.5%). Ports and rail alone ${pc1(X.PBPORTS.f)}, power alone ${pc1(X.PBPOWER.f)}: both round to ${pbMult}x.` } };

const breakTable = { exhibit: { type: 'table', title: 'Regime-break check (sensitivity, flagged; not the base)', head: ['Window', 'GE Shipping forward P/B (median)', 'Same-window set move', 'Multiple', 'Value', 'Rating'], rows: [
  ['Base: since Apr-2021', `${n2(HPB.med)}x (${HPB.n} points)`, pc1(PB5.f), SENSV[0].m, `₹${n0(SENSV[0].v)}`, ratingFor(SENSV[0].up)],
  ['Since the FY23 earnings step-up (from 1-Apr-2023)', `${n2(X.HPB_POST.med)}x (${X.HPB_POST.n} points; before it ${n2(X.HPB_PRE.med)}x)`, pc1(PBPOST.f), SENSV[1].m, `₹${n0(SENSV[1].v)}`, ratingFor(SENSV[1].up)],
], source: 'Screener.in; GAM Research. 1-Dec decision: a regime break is published on the rule as written, with the post-break window as a flagged sensitivity.' } };

const lo = pbLong.reduce((a, c) => (c[1] < a[1] ? c : a)), hi = pbLong.reduce((a, c) => (c[1] > a[1] ? c : a));
const charts = { pair: [
  { type: 'line', title: `Forward P/B since Apr-2021: median ${n2(HPB.med)}x; ${n2(ALL.at(-1).pb)}x on ${ASOF_TXT}`, unit: 'Price ÷ next year-end book (x)', x: ALL.map(r => r.d), series: [{ name: 'Forward P/B', values: ALL.map(r => Math.round(r.pb * 100) / 100), fmt: 'n2' }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: Math.round(HPB.med * 100) / 100, text: `Median ${n2(HPB.med)}x` }, { v: pbMult, text: `Our target: ${pbMult}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM estimates for FY27-28E book; GAM Research (GESHIP.mult.js)' },
  { type: 'line', title: `Since 2014 the stock has traded at ${n2(lo[1])}-${n2(hi[1])}x forward book`, unit: 'Price ÷ next year-end book (x)', x: pbLong.map(r => r[0]), series: [{ name: 'Forward P/B', values: pbLong.map(r => r[1]), fmt: 'n2', thin: true }], labels: 'extremes', yearTicks: true, yearStep: 2, source: 'Screener.in; GAM Research' },
] };

const sens = { exhibit: { type: 'table', title: 'Sensitivities (₹ per share; not the target)', head: ['Change', 'Multiple', 'Value', 'vs price', 'Rating'], wide: [0], rows: [
  ...SENSV.slice(1).map(s => [s.k, s.m, `₹${n0(s.v)}`, pc1(s.up), ratingFor(s.up)]),
  { hl: true, cells: [EXCASH.k, EXCASH.m, `**₹${n0(EXCASH.v)}**`, pc1(EXCASH.up), ratingFor(EXCASH.up)] },
  [`Nomura's target (${NOM.multiple}) on our Sep-28E book`, `${n2(medTp / bvSep28)}x`, `₹${n0(medTp)}`, pc1(nomUp), ratingFor(nomUp)],
  ['What the price implies on our Sep-28E book', `${n2(pbImplied)}x (trailing ${n2(pbTrail)}x)`, `₹${n0(price)}`, '0%', '–'],
], source: 'GAM Research (GESHIP.mult.js, GESHIP.ctx.js). Rows use the same Sep-28E book as the target.' } };

const navTable = { exhibit: { type: 'table', title: 'Cross-check: net asset value (the street\'s and management\'s yardstick)', head: ['Item', 'Value', 'Note'], wide: [2], rows: [
  ['Company NAV per share, Jun-2026 (consolidated)', `₹${n0(X.Q1.navPerShareCons[0])}-${n0(X.Q1.navPerShareCons[1])} (mid ₹${n0(NAVX.navMid)})`, 'Broker valuations of the fleet plus net cash (Q1FY27 presentation)'],
  ['of which net cash', `₹${n0(NAVX.cashPerJun)} a share`, `₹${n0(X.Q1.netCashCons)} cr at Jun-2026`],
  ['Implied fleet value (NAV less cash)', `₹${n0(NAVX.fleetNavCr)} cr`, 'Ships, rigs and vessels at second-hand market prices'],
  ['Price ÷ NAV; price ÷ ex-cash NAV', `${n2(NAVX.pNav)}x; ${n2(NAVX.pExNav)}x`, `Cash after the buyback to 30-Sep (₹${n0(cashNow)} cr) taken out of market value`],
  [`Nomura's form (0.75x fleet value + our Sep-28E net cash ₹${n0(ncSep28)} a share), fleet values flat`, `₹${n0(NAVX.flat)}`, `Nomura's ₹${n0(medTp)} also assumes the fleet grows and gains value to Sep-28`],
  ['Same, fleet values −20% (a normal down-cycle)', `₹${n0(NAVX.down20)}`, pc1((NAVX.down20 / price - 1) * 100) + ' vs price'],
  ['Same, fleet values −35% (FY20-21-like)', `₹${n0(NAVX.down35)}`, pc1((NAVX.down35 / price - 1) * 100) + ' vs price'],
  { hl: true, cells: ['**Our target on NAV**', `**${n2(NAVX.tpPNav)}x NAV; ${n2(NAVX.tpExNav)}x ex-cash NAV**`, 'Below the 0.75x where the company bought back stock'] },
], source: 'Q1FY27 presentation (NAV range, net cash); press reports of Nomura\'s note (28-Sep-2026); GAM Research. Our NAV figures hold the fleet at Jun-2026 values; we cannot test them against broker valuations.' } };

const blocks = [
  factorTable, breakTable, charts, sens, navTable,
  { callout: `**The cash is the crux, and we flag it.** Of our ₹${n0(bvSep28)} Sep-28E book, ₹${n0(ncSep28)} a share is net cash. The rule applies ${pbMult}x to all of it, so it values that cash at 70 paise in the rupee (~₹${n0(ncSep28 * (1 - pbMult))} a share less than face). If the ex-cash book is valued on its own history (${n2(HEX.med)}x median, ${n2(exMult)}x after the factor, on ₹${n0(exBookSep28)}) and the cash at face, the value is ₹${n0(EXCASH.v)} (${pc1(EXCASH.up)}, ${ratingFor(EXCASH.up)}). That is the value we would underwrite if the company commits the cash to buybacks; it is a sensitivity, not the target, because the rule is P/B on total book and the market has itself valued GE Shipping's cash below face for years (its forward P/B has been below 1x for most of the past decade). Either way the stock is not a BUY: with the cash at face, the operating business is priced at ${n2((price - ncSep28) / exBookSep28)}x Sep-28E ex-cash book, below its ${n2(HEX.med)}x median but on a book swollen by peak-cycle profits, and the ex-cash form is only ${pc1(EXCASH.up)} from the price.` },
  { h: `How firm the ${rating} is` },
  { p: `The target is ${pc1(V.upside)} from the ${ASOF_TXT} close (₹${n0(price)}). On the rule (BUY at +15% or more, SELL below −5%) the stock is a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}, so the SELL is firm on the rule: every window and sub-set gives ${pbMult}x. It turns HOLD only at a target of ~₹${n0(tpSell)}, i.e. ${n2(pbForSell)}x our Sep-28E book, above even the post-2023 median (${n2(X.HPB_POST.med)}x) and reached only by the ex-cash form; a BUY needs ${n2(pbForBuy)}x (~₹${n0(tpBuy)}), above every median we measure. Each 0.05x is ~₹${n0(0.05 * bvSep28)} a share. Even our bull case (₹${n0(SC.bull.tp)}) is below the price.` },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta} pts and EBITDA margin +${AS.scenarios.bull.marginDelta} pts a year vs base (EPS ₹${SC.bull.eps.map(n0).join(' / ')}); ${MULT.pb.bull}x (75th percentile ${n2(HPB.p75)}x × factor) on Sep-28E book ₹${n0(sb('bull').metric)}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue ${AS.revenueGrowth.map(v => (v > 0 ? '+' : '') + v).join(' / ')}%; EBITDA margin ${AS.ebitdaMargin.join(' / ')}%; EPS ₹${F.eps.map(n0).join(' / ')}; ${pbMult}x on Sep-28E book ₹${n0(bvSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta} pts and EBITDA margin ${AS.scenarios.bear.marginDelta} pts a year vs base (EPS ₹${SC.bear.eps.map(n0).join(' / ')}); ${MULT.pb.bear}x (25th percentile ${n2(HPB.p25)}x × factor) on ₹${n0(sb('bear').metric)}.`],
  ], source: 'GAM Research. Bull and bear move both earnings (book) and the multiple; the multiple does most of the work.' } },
  { pair: [
    { type: 'column', title: 'Target, bull and bear vs the price', unit: '₹ per share', x: ['Bear', 'Base target', 'Bull', 'Ex-cash form', 'Price (30-Sep-2026)', 'Nomura'], series: [{ name: '₹', values: [SC.bear.tp, V.tp, SC.bull.tp, EXCASH.v, Math.round(price), medTp], fmt: 'num' }], labels: 'all', source: 'GAM Research; press reports (Nomura)' },
    { type: 'column', title: `Multiple of Sep-28E book: the price implies ${n2(pbImplied)}x vs our ${pbMult}x`, unit: 'x Sep-28E book', x: ['Bear', 'GAM base', 'Own median', 'Price implies', 'Nomura TP', 'Bull'], series: [{ name: 'P/B', values: [MULT.pb.bear, pbMult, Math.round(HPB.med * 100) / 100, Math.round(pbImplied * 100) / 100, Math.round(medTp / bvSep28 * 100) / 100, MULT.pb.bull], fmt: 'n2' }], labels: 'all', source: 'GAM Research' },
  ] },
  { h: 'The DCF cross-check in detail' },
  { p: `The DCF gives ₹${n0(mv('dcf').value)}, above the price, for one reason: it assumes a normal market for ever. We fade revenue growth to ${AS.dcf.fadeGrowthTo}% and the EBITDA margin to ${AS.dcf.fadeMarginTo}% by year ten (GE Shipping averaged ~52% over FY21-26, a good stretch, and 30-46% in FY17-20), and capex to ${AS.dcf.fadeCapexPctTo}% of revenue. It adds net cash of ₹${n0(F.treasury[0])} cr at Mar-27E at face. A shipping DCF hides the cycle: it does not price the trough years (FY18-19 losses) the company will meet again. Cost of equity ${n1(V.ke)}% (rf ${AS.dcf.rf}%, beta ${AS.dcf.beta}, ERP ${AS.dcf.erp}%); with net cash, WACC equals it.` },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow to the firm', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27E (cash and investments less borrowings)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward six months)**', `**₹${n0(mv('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. Terminal growth ${AS.dcf.terminalGrowth}%; depreciation ${AS.dcf.depPctOfSales}% of revenue in the fade years; ${SH.toFixed(2)} cr shares.` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
];
module.exports = { blocks };
