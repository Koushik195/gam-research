// VEDL report, part 5b: cross-checks, sensitivities, scenarios and the peer table (appended to the valuation chapter).
module.exports = X => {
  const { F, V, n0, n1, n2, pc, pc1, price, shares, bm, DISC, DS, OWNPE, PEMULT, peMv, kPe, PEL, EVL, PEERS, SET, WIDE, shortName, sep, SENS, HZ_TP, LT, tpAtDisc, postList, preList, AS, MULT, peWide, OWN_ZI, seg } = X;
  const peerRow = p => [shortName(p.symbol) + (p.symbol === 'VAML' ? ' (not in move)' : ''), n0(p.mcapCr), p.ebitdaMargin == null ? '–' : p.ebitdaMargin + '%', n1(p.evEbitda), EVL[p.symbol] == null ? '–' : pc1(EVL[p.symbol]), n1(p.pe), PEL[p.symbol] == null ? '–' : pc1(PEL[p.symbol]), p.roe == null ? '–' : p.roe + '%'];
  return [
    { exhibit: { type: 'table', title: 'Target price and cross-check', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Holding-company sum of the parts**', '**Target**', 'HZL at market; rest at Sep-28E EV/EBITDA; less debt outside HZL', `${DISC.base}% discount`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(sep(F.eps))}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(bm('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-check tells us.** Vedanta's own forward P/E since the ex-date (median ${n2(OWNPE.med)}x FY28E EPS) × the non-ferrous peers' ${pc1(peMv)} P/E move over the same window = ${PEMULT.base}x Sep-28E EPS, or ₹${n0(bm('pe').value)}: ${pc(bm('pe').vsTarget)} against the target. The P/E view is lower because the whole sector de-rated over the window (HZL's own P/E is ${pc1(PEL.HINDZINC)} against its median since May) while our sum of the parts takes HZL at its 30-Sep price. No DCF: the engine's DCF values 100% of consolidated cash flows against Vedanta's shares, which overstates the owners' claim by HZL's 39% minority (it reads ₹{{dcf.intrinsicTp|num}}), so we do not show it as a cross-check.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Nuvama\'s 30% discount', `30% instead of ${DISC.base}%`, n0(SENS.nuvama30)],
      ['Discount since the demerged companies listed (15-Jun)', `median ${n1(postList.med)}% → ${Math.round(postList.med)}%`, n0(tpAtDisc(Math.round(postList.med)))],
      ['Discount before they listed (May-June)', `median ${n1(preList.med)}% → ${Math.round(preList.med)}%`, n0(tpAtDisc(Math.round(preList.med)))],
      ['HZL at our own target (₹' + HZ_TP + ', HOLD) instead of market', `${DISC.base}% discount`, n0(SENS.hzAtTp)],
      ['"Market less 20%" on the HZL stake, no other discount', 'The rule we use for listed stakes inside an operating company', n0(SENS.hzLess20)],
      ['ICICI Direct\'s pre-demerger multiples (ZI 5x, copper and others 4x) and 20% discount', 'HZL at market', n0(SENS.idirect)],
      ['Zinc International at 5x (ICICI Direct) instead of ' + MULT.zi.base + 'x', `${DISC.base}% discount`, n0(SENS.zi5)],
      ['Net debt outside HZL at Mar-26 (₹16,116 cr) instead of Jun-26', `${DISC.base}% discount`, n0(SENS.ndMar)],
      ['No discount at all', 'Look-through value', n0(SENS.noDisc)],
      ['Each 10% on HZL\'s share price', `${DISC.base}% discount`, `±${n0(SENS.hzPer10)}`],
      ['Land bank (Vedanta Property Platforms)', 'Not in our value; management\'s ₹30,000 cr is "aspirational": ₹1 of value per share per ₹391 cr', '–'],
      ['P/E cross-check with the widened metals set', `${pc1(peWide)} move: ${n1(OWNPE.med * (1 + peWide / 100))}x`, n0(sep(F.eps) * Math.round(OWNPE.med * (1 + peWide / 100) * 2) / 2)],
    ], source: 'GAM Research. Sub-windows and other views are shown, not blended into the base.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Discount ${DISC.bull}% (25th percentile); ZI ${MULT.zi.bull}x, copper and others ${MULT.cu.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `HZL at ₹${X.HZ_PX}; Zinc International ${AS.ziBuild.kt.join(' / ')} kt; copper margin ${AS.segments.find(s => s.key === 'cu').marginPct.join(' / ')}%; discount ${DISC.base}% (median since the ex-date).`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Discount ${DISC.bear}% (the 30-Sep level); ZI ${MULT.zi.bear}x, copper and others ${MULT.cu.bear}x.`],
    ], source: 'GAM Research. HZL is held at its 30-Sep price in all three; the scenarios move the unlisted businesses and the discount.' } },
    { exhibit: { type: 'table', title: 'Listed non-ferrous peers (30-Sep-2026 close)', head: ['Company', 'Market value (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'vs median since 1-May', 'P/E (x)', 'P/E vs median since 1-May', 'ROE'], rows: [
      ...PEERS.filter(p => SET.includes(p.symbol)).map(peerRow),
      { hl: true, cells: ['**Vedanta (GAM)**', n0(price * shares), '{{F.ebitdaMargin.0|pct}} FY27E', '–', '–', `${n1(price / F.eps[0])} FY27E`, '–', '–'] },
    ], source: 'Screener.in via asof-peers (trailing multiples at the 30-Sep-2026 close); GAM estimates for Vedanta. Vedanta Aluminium (listed 15-Jun-2026) is left out: Screener has no usable EV/EBITDA for it at 30-Sep. Vedanta\'s EV/EBITDA is not shown: its consolidated EBITDA includes 100% of HZL.' } },
  ];
};
