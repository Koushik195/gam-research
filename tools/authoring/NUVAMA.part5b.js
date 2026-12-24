// Nuvama Wealth report, part 5b: cross-checks, scenarios, DCF, peers (valuation chapter, continued) and risks & honest summary.
const X = require('./NUVAMA.ctx');
const { F, V, A, b, n0, n1, n2, pc, ASOF_TXT, mv, pem, pbm, HPE, HPB, pbNow, pbSep, peNow, peSep, trailingPe, PR, drPe, BASE, AMC, CM, shortName, rating, VAR, VAR2,
  buyBelow, sellAbove, ruleText, epsSep28, bvSep28, epsCagr, medAll, price, FY26, BR, AS, sh, C } = X;
const pb = mv('pb'), dc = mv('dcf');
const pctv = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const peerRow = s => { const p = PR[s]; return [shortName(s), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc(drPe[s]) + (BASE.includes(s) ? '' : ' (sensitivity)'), p.roe + '%']; };
const l12 = VAR[1], cmv = VAR[7], self = VAR[8], noMove = VAR[9], mkt = VAR2[0], perTurn = epsSep28;
const afterTax = v => v * (1 - BR.costIncomePct[1] / 100) * (1 - AS.taxRate[1] / 100) / sh * pem.base;

const blocks = [
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep28)}`, `${pem.base}x (bull ${pem.bull}x, bear ${pem.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/B', 'Cross-check', `Sep-28E book ₹${n1(bvSep28)} a share`, `${pbm.base}x (bull ${pbm.bull}x, bear ${pbm.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pctv(pb.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check (not usable)', `15-year free cash flow, ${n1(V.ke)}% discount rate, ${V.terminalGrowth}% after`, 'gross-basis EBITDA; client money as cash', '{{dcf.blend.methods.2.value|num}}', pctv(dc.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs price', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks say.** P/B: Nuvama's own forward P/B since Apr-2024 has a median of ${n1(HPB.med)}x (middle half ${n1(HPB.p25)}-${n1(HPB.p75)}x; ${n1(pbNow)}x FY28E book now, ${n1(pbSep)}x Sep-28E). With no sector move (no broker uses P/B here), ${pbm.base}x gives ₹${n0(pb.value)}, ${pctv(pb.vsTarget)} against the target, close to the no-move P/E row (₹${n0(noMove.tp)}): the gap to our target is the peer move plus book growing slower than EPS at a 50% payout. The DCF (₹${n0(dc.value)}) is not usable and gets no weight: on Screener's gross basis EBITDA is before the ₹1,200-1,600 cr a year of finance cost that funds the loan book, so the engine's free cash flow leaves out a real operating cost, and its "net cash" (₹${n0(V.netCash)} cr) includes clients' margin money that belongs to clients. We show it because the house format requires it.` },
  { exhibit: { type: 'table', title: 'What moves the target', head: ['Item', '₹ per share', 'Why it matters'], wide: [2], rows: [
    ['Each 1x on Sep-28E EPS', `~${n0(perTurn)}`, `Going from ${pem.base}x back to the ${n1(HPE.med)}x own median would cost ~₹${n0((pem.base - HPE.med) * perTurn)}`],
    ['Asset services ₹100 cr a year lower', `~−${n0(afterTax(100))}`, 'One large client or a change in collateral rules; after costs at the group ratio and tax, at the target multiple (the true drop is larger: the business runs below the group cost ratio)'],
    ['Cost-to-income 1 point higher', `~−${n0(X.bridge.rev[1] * 0.01 * (1 - AS.taxRate[1] / 100) / sh * pem.base)}`, `₹${n0(X.bridge.rev[1] * 0.01)}-${n0(X.bridge.rev[2] * 0.01)} cr of cost a year on FY28-29E revenue`],
    ['ESAR cost of ₹70 cr a year', `~−${n0(70 * (1 - AS.taxRate[1] / 100) / sh * pem.base)}`, 'Management\'s ₹300-400 cr over five years, front-loaded; not in our numbers'],
    ['MOSL\'s earnings instead of ours', `${pctv((VAR2[2].tp / V.tp - 1) * 100)} (₹${n0(VAR2[2].tp)})`, `MOSL's FY28E EPS of ₹90 rolled to Sep-28E is ₹${n1(X.moslSep)}; ours ₹${n1(epsSep28)}`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs price', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} (${pem.bull}x).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Company revenue ₹${X.bridge.rev.map(n0).join(' / ')} cr; cost-to-income ${BR.costIncomePct.join(' / ')}%; ${pem.base}x Sep-28E EPS.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} (${pem.bear}x).`],
  ], source: 'GAM Research. Scenario earnings move more than revenue because finance cost is held at the base level' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['"Net cash" at Mar-27E (engine treasury: includes clients\' margin money)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: `GAM Research. ${n1(V.ke)}% cost of equity (6.5% risk-free, beta 1.1, 6% premium). Gross-basis EBITDA is before finance cost on the loan book, and the engine's cash includes clients' money: both overstate the value. Not used` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed wealth, broking, asset-management and market-infrastructure peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs median since 1-Apr-2024', 'ROE'], rows: [
    ['**Nuvama Wealth**', n0(PR.NUVAMA.mcapCr), n0(A.sales[b]), `${n0(A.ebitdaMargin[b])}%`, n1(PR.NUVAMA.pe), `${pc(drPe.NUVAMA)} (not used)`, PR.NUVAMA.roe + '%'],
    ...BASE.map(peerRow), peerRow('MOTILALOFS'), ...AMC.map(peerRow), ...CM.map(peerRow),
  ], source: `Screener.in, at the NSE close on ${ASOF_TXT}. Revenue and margins are on each company's Screener basis (gross of finance cost for those with loan books), so margins are not comparable across business models. Nuvama's trailing P/E ${n1(PR.NUVAMA.pe)}x is Screener's peer-table figure; on FY26 + Q1FY27 − Q1FY26 EPS we get ${n1(trailingPe)}x; elsewhere we quote ${n1(peNow)}x on FY28E and ${n1(peSep)}x on Sep-28E` } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good wealth franchise plus a cyclical clearing and broking arm at its own average multiple; a thin BUY at ₹${n0(V.tp)}`,
  blocks: [
    { callout: `**What you are buying:** a wealth manager for India's affluent and very rich (₹${(C.profile.wealthClientAssetsCr / 100000).toFixed(2)} lakh crore of client assets) with a high-return asset-services business (₹${(C.profile.asAssetsCr / 100000).toFixed(2)} lakh crore), institutional broking and banking, and a young asset manager. EPS should grow ~${Math.round(epsCagr)}% a year to FY29E; about half the profit moves with markets.` },
    { callout: `**What you are paying:** ${n1(peNow)}x FY28E and ${n1(peSep)}x Sep-28E EPS, at its own forward median since Apr-2024 (${n1(HPE.med)}x), while the broking and wealth peers trade ${Math.round(X.sectorPe)}% above theirs. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. **Where we could be wrong:** the margin over the BUY line is small. On Nuvama's own move the target is ₹${n0(self.tp)} and with no move ₹${n0(noMove.tp)} (both HOLD); on the last 12 months ₹${n0(l12.tp)} (${l12.rating}); on the capital-market set ₹${n0(cmv.tp)} (${cmv.rating}). The street median is ₹${n0(medAll)}, higher than ours on earnings.` },
    { exhibit: { type: 'table', title: 'What would prove us too cautious', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Capital markets recover faster (MOSL: equity pipeline reopens)', 'Medium', 'IPO and block activity; quarterly capital-markets revenue vs ~₹180 cr'],
      ['Asset services keeps growing 25%+', 'Medium', 'FPI flows, new clearing clients, collateral mix'],
      ['A sale of control at a premium', 'Low-medium', 'Filings on PAG\'s stake; an open offer for 26%'],
      ['Private-wealth cost-to-income falls to 60-62% sooner', 'Low-medium', 'Quarterly Nuvama Private costs and RM hiring'],
    ], source: 'Q1FY27 call and deck; MOSL 1-Aug-2026; GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A fall in equity markets or tighter derivatives rules', 'Medium', 'Asset services, capital markets and wealth transactions all fall together; bear case {{scen.bear.tp|inr}}'],
      ['Another large asset-services client leaves', 'Medium', 'The Q2FY26 exit took a year to make good'],
      ['The Supreme Court rules against Nuvama Clearing', 'Low-medium', `Up to ₹482 cr of collateral at stake (~₹${n0(482 / sh)} a share, ~${Math.round(482 / FY26.patPl * 100)}% of FY26 profit) if reinstated in full; no provision`],
      ['PAG sells in blocks rather than as a control sale', 'Medium', 'Supply overhang on ~54% of the shares'],
      ['Relationship managers leave for rivals', 'Medium', 'Client assets follow them; pay rises'],
      ['The multiple stays where it is', 'Medium', `At today's ${n1(peSep)}x Sep-28E (${mkt.mult}x) the target would be ₹${n0(mkt.tp)}, a ${mkt.rating}`],
    ], source: 'AR FY26; company calls; press reports; GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Rating bands on today's target:** BUY below ~₹${n0(buyBelow)}, HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, SELL above ~₹${n0(sellAbove)}.`,
      `**What we would underwrite:** the base, ₹{{dcf.tp|num}} (${pem.base}x Sep-28E). **Biggest swing factors:** the multiple (~₹${n0(perTurn)} a share a turn) and asset-services revenue.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Client assets', v: `₹${(C.profile.clientAssetsCr / 100000).toFixed(1)} lakh cr`, d: 'Jun-2026' },
      { k: 'Q1FY27 profit', v: `+${Math.round(X.Q1.patGrowth)}%`, d: `₹${X.Q1.pat} cr` },
      { k: 'Forward P/E now', v: `${n1(peNow)}x`, d: `median since Apr-2024 ${n1(HPE.med)}x` },
      { k: 'EPS growth FY26-29E', v: `${Math.round(epsCagr)}%`, d: 'a year' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { blocks, risks };
