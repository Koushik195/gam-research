// CRISIL report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./CRISIL.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, evm, FM, HEV, evNow, peNow, peSep, PR, drPe, drEv, BASE, sectorEv, shortName, rating, VAR, VAR2, VAR3,
  buyBelow, sellAbove, ruleText, impliedWacc, perTurn, epsSep28, ebitdaSep28, netSep28, evAfter, epsCagr, ST, cutRat, cutRas, cutFx } = X;
const ev = mv('ev'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const evC = (PR.CRISIL.mcapCr - A.cashAndInvestments[b] + A.borrowings[b]) / A.ebitda[b];
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.evEbitda), n1(p.pe), pc(drPe[s]), p.roe + '%']; };
const raV = VAR[0], l12 = VAR[5], mkt = VAR2[0], kot = VAR2[1];
const pctAbove = Math.round(X.all.filter(x => x.pe > X.peNow).length / X.all.length * 100);

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + treasury net of leases ₹${n0(netSep28)} cr`, `${evm.base}x (bull ${evm.bull}x, bear ${evm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, `implies ${n1(V.intrinsicTp / F.eps[1])}x CY27E EPS`, '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** EV/EBITDA: Crisil's own forward EV/EBITDA since Apr-2021 has a median of ${n1(HEV.med)}x (${n1(evNow)}x now); the same seven peers moved ${pc(sectorEv)} (${BASE.map(s => `${shortName(s)} ${pc(drEv[s])}`).join(', ')}), giving ${n1(evAfter)}x → ${evm.base}x and ₹${n0(ev.value)}, ${pctv(ev.vsTarget)} against the target. It uses the same history and peers, so it confirms the arithmetic, not the judgement. **The DCF disagrees**: ₹${n0(V.intrinsicTp)}, ${pctv((V.intrinsicTp / X.price - 1) * 100)} against today's price. On our long-run case (growth fading to 9%, margin ~31%, 6% after year 15) the ₹${n0(X.price)} price needs a discount rate of ~${n1(impliedWacc)}% instead of ${n1(V.ke)}%: the market already pays roughly a fair DCF value, and our target needs it to pay for the multiple Crisil commanded in 2021-25.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Kotak's ~30x instead of ${pem.base}x would cost ~₹${n0((pem.base - 30) * perTurn)}`],
    ['Ratings growth 5 points a year lower (CY27-28E)', `−${n0(V.tp - VAR3[0].tp)}`, `Sep-28E EPS −₹${n1(cutRat)}; target ₹${n0(VAR3[0].tp)}`],
    ['RAS growth 5% instead of 10% (CY27-28E)', `−${n0(V.tp - VAR3[1].tp)}`, `Sep-28E EPS −₹${n1(cutRas)}; target ₹${n0(VAR3[1].tp)}`],
    ['Rupee 5% stronger', `−${n0(V.tp - VAR3[2].tp)}`, `Sep-28E EPS −₹${n1(cutFx)}; target ₹${n0(VAR3[2].tp)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${pem.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${pem.bear}x.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of CY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Treasury net of leases at Dec-26E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. No bank debt, so the ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 0.9, 6% premium) is the discount rate; rolled 9 months to Sep-27. Free cash flow excludes other income, which enters only through the cash book. Contingent tax demands (₹780 cr) are not deducted` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'Last-year revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'P/E (x)', 'P/E vs five-year median', 'ROE'], rows: [
    ['**Crisil**', n0(PR.CRISIL.mcapCr), n0(A.sales[b]), `${n1(A.ebitdaMargin[b])}%`, n1(evC), n1(PR.CRISIL.pe), `${pc(drPe.CRISIL)} (own)`, PR.CRISIL.roe + '%'],
    ...BASE.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Crisil CY25; ICRA, CARE and the capital-market names FY26 (March). Crisil's EV/EBITDA is market value less cash and investments plus leases, over CY25 EBITDA (Screener shows ${n1(PR.CRISIL.evEbitda)}x). AMC revenue may include treasury income` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a quality franchise priced below ${pctAbove}% of its last five years; the rule says BUY at ₹${n0(V.tp)}, the rating agencies' de-rating says HOLD at ₹${n0(raV.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's largest rating agency (a regulated franchise growing mid-teens), the S&P back office (cost-plus work from the parent), and a global research and benchmarking business for large banks (~70% of revenue, billed mostly in dollars). ~30% EBITDA margins, no debt, ~₹1,350 cr of cash, ~58% payout, ROE ~27%. EPS should grow ~${Math.round(epsCagr)}% a year to CY28E.` },
    { callout: `**What you are paying:** ${n1(peNow)}x CY27E and ${n1(peSep)}x Sep-28E EPS, lower than in ${pctAbove}% of weeks since Apr-2021 (median ${n1(FM.median)}x). Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} on the house rule. **Where we could be wrong:** the market has marked down rating agencies (ICRA ${pc(drPe.ICRA)}, CARE ${pc(drPe.CARERATING)}) and Indian research and IT services as a group (IT set ${pc(X.sens.it)}) on bond-market weakness, captive-work and GenAI fears. If that is a lasting change, Crisil is worth ₹${n0(raV.tp)}-${n0(kot.tp)} (HOLD), and our DCF (₹${n0(V.intrinsicTp)}) says the price is already fair.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Bond issuance recovers as rates fall', 'Medium', 'Prime Database issuance; Crisil Ratings growth above 15%'],
      ['S&P sends more analytical work', 'Medium', 'Related-party revenue (+21% in CY25)'],
      ['RAS keeps growing in the teens after PriceMetrix laps', 'Low-medium', 'RAS growth from Q4CY26, when the acquisition is in both years'],
      ['AI products start to sell', 'Low', 'Any disclosure of GenAI revenue or pricing'],
    ], source: 'Company decks and call; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Weak bond market lasts; surveillance growth fades', 'Medium', `Ratings 5 points slower costs ~₹${n0(V.tp - VAR3[0].tp)} a share`],
      ['GenAI and banks\' own centres cut RAS pricing', 'Medium', `RAS at 5% a year costs ~₹${n0(V.tp - VAR3[1].tp)} a share`],
      ['A stronger rupee', 'Low-medium', `5% stronger costs ~₹${n0(V.tp - VAR3[2].tp)} a share`],
      ['S&P re-prices or moves its captive work', 'Low', '~10% of revenue at a parent-set margin'],
      ['The multiple stays where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${mkt.mult}x) the target would be ₹${n0(mkt.tp)}, a ${mkt.rating}`],
      ['Tax disputes go against Crisil', 'Low', '₹780 cr of demands (~₹107 a share) not provided'],
      ['A rating failure (an IL&FS-type default)', 'Low', 'Reputation and SEBI action hit the most valuable franchise'],
    ], source: 'AR 2025; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(raV.tp)}-${n0(l12.tp)} on the rating agencies' move or the last 12 months (HOLD), near Kotak's ₹${n0(ST[0].tp)}. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Ratings growth', v: '+21%', d: 'H1 CY26, while bond issuance fell 18%' },
      { k: 'Revenue abroad', v: '69%', d: 'of CY25 revenue billed outside India' },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'EPS growth CY25-28E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
