// 360 ONE WAM report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./360ONE.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, pbm, FM, HPB, pbNow, pbSep, peNow, peSep, trailingPe, PR, drPe, BASE, AMC, CM, shortName, rating, VAR, VAR2, dil,
  buyBelow, sellAbove, ruleText, perTurn, epsSep28, bvSep28, epsCagr, medAll, price, SC, FY26, wShares, wCash } = X;
const pb = mv('pb'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc(drPe[s]) + (BASE.includes(s) ? '' : ' (sensitivity)'), p.roe + '%']; };
const wealth = VAR[3], noMove = VAR[9], self = VAR[8], cmv = VAR[7], mkt = VAR2[1];

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n1(bvSep28)} a share (incl. goodwill)`, `${pbm.base}x (bull ${pbm.bull}x, bear ${pbm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check (distorted)', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, 'loan growth counted as cash spent', '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/B: 360 ONE's own forward P/B since Apr-2021 has a median of ${n1(HPB.med)}x (middle half ${n1(HPB.p25)}-${n1(HPB.p75)}x; ${n1(pbNow)}x FY28E book now, ${n1(pbSep)}x Sep-28E). We apply no sector move (no broker uses P/B here), so ${pbm.base}x gives ₹${n0(pb.value)}, ${pctv(pb.vsTarget)} against the target: close to the no-move P/E row (₹${n0(noMove.tp)}), which says the gap to our target is the peer move, not the earnings. The book includes ₹3,113 cr of goodwill and intangibles (~₹77 a share). The DCF (₹${n0(dc.value)}) is not a useful check here: our engine treats the loan book as working capital, so each rupee lent is a rupee of cash spent and borrowings are netted off as debt (₹${n0(-V.netCash)} cr). For a lender that counts the funding twice. We show it because the house format requires it, and give it no weight.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x back to the ${n1(FM.median)}x own median would cost ~₹${n0((pem.base - FM.median) * perTurn)}`],
    ['Each 1 bp of ARR fee rate in FY28-29E', `~${n0(X.bridge.avg[1] * 0.0001 * (1 - X.BR.costIncomePct[1] / 100) * (1 - X.AS.taxRate[1] / 100) / X.sh * pem.base)}`, `₹${n0(X.bridge.avg[1] / 10000)}-${n0(X.bridge.avg[2] / 10000)} cr of revenue a year on FY28-29E average ARR AUM, after costs and tax, at the target multiple`],
    ['Carry ₹100 cr a year lower', `~−${n0(100 * (1 - X.BR.costIncomePct[1] / 100) * (1 - X.AS.taxRate[1] / 100) / X.sh * pem.base)}`, 'Carry depends on exits from private-equity and real-estate funds'],
    ['All warrants converted', `${pctv((dil.tp / V.tp - 1) * 100)} (₹${n0(dil.tp)})`, `+${n2(wShares)} cr shares and +₹${n0(wCash)} cr of cash; UBS's strike (₹1,030) equals the 30-Sep price`],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR2[4].tp / V.tp - 1) * 100)} (₹${n0(VAR2[4].tp)})`, `MOSL's FY28E EPS of ₹40.8 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} (${pem.bull}x).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Average ARR AUM +${X.BR.avgArrGrowthPct.join('% / +')}%; fee rate ${X.BR.retExCarryPct.join(' / ')}%; cost-to-income ${X.BR.costIncomePct.join(' / ')}%; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} (${pem.bear}x).`],
  ], source: 'GAM Research. Scenario earnings move more than revenue because finance cost is held at the base level' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (investments and cash less borrowings) at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.1, 6% premium). Free cash flow is after loan-book growth (in working capital) and the borrowings that fund it are deducted as debt; this understates the value of a lender` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed wealth, broking and asset-management peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median since Sep-2021', 'ROE'], rows: [
    ['**360 ONE WAM**', n0(PR['360ONE'].mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(PR['360ONE'].pe), `${pc(drPe['360ONE'])} (not used)`, PR['360ONE'].roe + '%'],
    ...BASE.map(peerRow), ...['ANGELONE', 'MOTILALOFS'].map(peerRow), ...AMC.map(peerRow), ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Revenue and margins are on each company's Screener basis (gross of finance cost for those with lending books), so margins are not comparable across business models. 360 ONE's trailing P/E ${n1(PR['360ONE'].pe)}x is Screener's peer-table figure; on FY26 + Q1FY27 − Q1FY26 EPS we get ${n1(trailingPe)}x; elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a leading franchise at its own average multiple; the peer rule says BUY at ₹${n0(V.tp)}, we would underwrite ₹${n0(wealth.tp)}`,
  blocks: [
    { callout: `**What you are buying:** India's largest independent wealth manager for the very rich (ARR assets ₹${(X.C.profile.arrAumCr / 100000).toFixed(2)} lakh crore), with its own alternatives platform, a ₹${n0(X.C.profile.lendingBookCr)} cr loan book and broking. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E: assets ~20% a year, less a slowly falling fee rate, with some operating leverage.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, close to its five-year forward median of ${n1(FM.median)}x, while the listed wealth and broking peers trade ${Math.round(X.sectorPe)}% above their own medians. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the peer move rests on three names, one of them a broker (+${Math.round(drPe.IIFLCAPS)}%). On wealth managers alone the target is ₹${n0(wealth.tp)} (BUY); on 360 ONE's own move ₹${n0(self.tp)} and with no move ₹${n0(noMove.tp)} (both HOLD); on the capital-market set ₹${n0(cmv.tp)} (${cmv.rating}). The street median is ₹${n0(medAll)}.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Flows above guidance (MOSL expects 15-18% of opening AUM)', 'Medium', 'Quarterly ARR net flows; UBS referrals; HNI business'],
      ['Cost-to-income falls faster (MOSL ~48% by FY28E)', 'Medium', 'Quarterly costs as HNI and ET Money break even'],
      ['Carry and broking stay high', 'Low-medium', 'Exits from the private-equity and real-estate funds; equity volumes'],
      ['Fee rate holds near 0.68%', 'Low-medium', 'Mix of advisory vs distribution and own funds'],
    ], source: 'Q1FY27 call and deck; MOSL 18-Sep-2026; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in equity markets', 'Medium', 'ARR assets, carry and TBR all fall; bear case {{scen.bear.tp|inr}}'],
      ['Relationship managers leave for rivals', 'Medium', 'Client assets follow them; costs rise to hire and retain (the 24-30 month cycle the MD describes)'],
      ['The income-tax dispute goes against the company', 'Low-medium', `₹336 cr order (~₹8 a share, ~${Math.round(336 / FY26.patPl * 100)}% of FY26 profit) if paid in full; contingent liabilities ₹877 cr in all`],
      ['Credit losses in the loan book', 'Low', 'Loans against securities; a sharp fall in concentrated collateral would test it'],
      ['The multiple stays where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${mkt.mult}x) the target would be ₹${n0(mkt.tp)}, a ${mkt.rating}`],
      ['CEO transition', 'Low-medium', 'An outsider as CEO from Feb-2027; founders remain'],
    ], source: 'AR FY26; company calls; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** ₹${n0(wealth.tp)} (${wealth.mult}x Sep-28E, wealth managers only), still a BUY at ₹${n0(price)}. **Biggest swing factor:** the multiple (~₹${n0(perTurn)} a share a turn).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ARR assets', v: `₹${(X.C.profile.arrAumCr / 100000).toFixed(1)} lakh cr`, d: 'Jun-2026, +19% YoY' },
      { k: 'Fee rate ex-carry', v: `${X.SA.at(-1).retExCarryPct}%`, d: `FY26; ${X.SA[0].retExCarryPct}% in FY21` },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `five-year median ${n1(FM.median)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
