// MOFSL report, part 5: street view and valuation (SOTP on Sep-28E, derivation of the operating multiple, sensitivities; cross-checks in part5b).
const X = require('./MOTILALOFS.ctx');
const { D, V, A, b, n0, n1, n2, pc, pc1, ASOF_TXT, price, HPE, HPE24, HPE12, HPEpre, HPE5, peNow, peSepNow, trailingPe, BASE, AMC, CAPM, drPe, MEDPE, CHECK, sectorPe, sens,
  shortName, rating, ST, medAll, shortDate, VAR, VAR2, multForBuy, multForSell, MULT, SOTP, opSep, opSepBull, opSepBear, hfcBookSep, trBookTarget, hfcVal, sh, opAfter, opBull, opBear, fwdPeChart, buyBelow, sellAbove, opCagr, FM } = X;
const SN = D.street, M = MULT.op, perTurn = opSep / sh;
const ps = v => n0(v / sh);
const w24 = VAR[0], l12 = VAR[1], noMove = VAR[8], mkt = VAR2[7];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: three Buys (₹${n0(Math.min(...ST.map(s => s.tp)))}-${n0(Math.max(...ST.map(s => s.tp)))}), all by sum of the parts; our ₹${n0(V.tp)} is below every one`,
  blocks: [
    { p: `MOFSL is itself a broker, so we use only third-party views. Three brokers had dated targets standing on ${ASOF_TXT}: ${ST.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)} (${shortDate(s.date)})`).join(', ')}; median **₹${n0(medAll)}**. Older targets (Emkay ₹850, Apr-2025; ICICI Securities' earlier ₹975) are superseded. The bull case in the notes is a mix shift to asset and wealth management that earns a higher multiple; the debate is how much to pay for broking and capital markets and how to treat the treasury book. **Our ₹${n0(V.tp)} is below all three** because the stock's own history (ex-treasury) is far lower than the street's segment multiples: the valuation chapter shows why and what we would underwrite instead.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [r.replace(/Rs(?=\d)/g, '₹')]), source: 'Broker notes and press summaries, company filings and calls to 30-Sep-2026; GAM Research' } },
  ],
};

const rows = SN.brokers.map(s => [s.broker + (s.low ? ' *' : ''), s.rating, n0(s.tp), shortDate(s.date), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis.replace(/Rs(?=\d)/g, '₹')]);
const vr = v => [v.name.replace(/Rs(?=\d)/g, '₹'), v.own ? `${n1(v.own)}x` : '–', v.move != null ? pc(v.move) : '–', `${n1(v.mult)}x`, n0(v.tp), pc(v.up), v.rating === rating ? v.rating : `**${v.rating}**`];
const moveTxt = BASE.map(s => `${shortName(s)} ${n1(MEDPE[s])}x → ${pc1(drPe[s])}${CHECK[s].first > '2021-10-31' ? ` (from listing, ${shortDate(CHECK[s].first)})` : ''}`).join(', ');
const ALLV = [...VAR, ...VAR2], flips = ALLV.filter(v => v.rating !== rating);
const P = SOTP.parts;

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: sum of the parts gives {{dcf.tp|inr}}, a SELL on the house rule; on the post-2024 window ₹${n0(w24.tp)}, a HOLD`,
  blocks: [
    { h: 'How the street values MOFSL' },
    { p: SN.methodText },
    { exhibit: { type: 'table', title: 'How the street values MOFSL (latest note per broker, to 30-Sep-2026)', head: ['Broker', 'Rating', 'Target (₹)', 'Date', 'Method', 'Multiple', 'On', 'Note'], wide: [7], rows: [
      ...rows,
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '30-Sep-26', '**SOTP**', `**${M.base}x operating PAT ex-HFC; HFC 1.2x book; treasury 1.0x**`, '**Sep-28E**', 'House rule on the operating businesses: own forward median lifted by the broking and wealth set\'s move'] },
    ], source: 'ICICI Securities (30-Jul-2026; topnews.in summary 4-Aug-2026), UBS (11-Jun-2026; Business Today 12-Jun-2026), Investec (investing.com). * = secondary source only, low confidence. n.d. = not disclosed' } },
    { h: 'Our target price' },
    { p: `We use the street's method, a sum of the parts at 30-Sep-2027, with one multiple for the operating businesses ex-housing finance (the stock's own history is only available for the group as a whole). Operating PAT ex-housing finance for Sep-28E (half FY28E, half FY29E) is ₹${n0(opSep)} cr; at ${M.base}x that is ₹${n0(P[0].adj.base)} cr. Housing finance at ${X.HFC_PB}x Sep-28E book (₹${n0(hfcBookSep)} cr) is ₹${n0(hfcVal)} cr, and the treasury book at 1.0x, grown at 8% to Sep-2027, is ₹${n0(trBookTarget)} cr. Total ₹${n0(P.reduce((t, p) => t + p.adj.base, 0))} cr over ${n1(sh)} cr shares is ₹${n1(V.blend.value)}, rounded to **{{dcf.tp|inr}}**, {{dcf.upside|chg}} from ₹${n0(price)} (NSE close, 30-Sep-2026): **${rating}** on our rule (BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}). We take no holding-company discount: the parts are businesses MOFSL owns and runs, and our operating multiple already comes from the group's own trading history.` },
    { exhibit: { type: 'table', title: 'Sum of the parts (30-Sep-2027 target)', head: ['Part', 'Basis', 'Value (₹ cr)', '₹ per share', 'Bull (₹ cr)', 'Bear (₹ cr)'], wide: [1], rows: [
      ...P.map(p => [p.name, p.metricLabel.replace(/Rs(?=\d)/g, '₹'), n0(p.adj.base), ps(p.adj.base), n0(p.adj.bull), n0(p.adj.bear)]),
      { hl: true, cells: ['**Equity value**', '', `**${n0(P.reduce((t, p) => t + p.adj.base, 0))}**`, '**{{dcf.tp|num}}** (rounded)', n0(P.reduce((t, p) => t + p.adj.bull, 0)), n0(P.reduce((t, p) => t + p.adj.bear, 0))] },
    ], source: 'GAM Research. Bull: operating PAT +10%, bull multiple; bear: operating PAT −15%, bear multiple, treasury 15% below book' } },
    { h: 'How we derive the operating multiple' },
    { p: `House rule: the stock's own one-year-forward P/E since 1-Apr-2021, times the move in its sector, then tested. **Own history, ex-treasury and ex-housing finance:** every weekly close, (market value − the treasury book at the latest March − 1.2x housing-finance net worth) ÷ the next full year's operating PAT ex-housing finance (company figures, our forecasts for FY27-28E): ${HPE.n} points, median **${n1(HPE.med)}x**, middle half ${n1(HPE.p25)}-${n1(HPE.p75)}x. Reported P/E is useless here (treasury marks), which is why we strip the book out. **Sector move:** ${moveTxt}; median **${pc1(sectorPe)}**. ${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} = ${n1(opAfter)}x → **${M.base}x**; bull ${n1(opBull)}x → ${M.bull}x and bear ${n1(opBear)}x → ${M.bear}x from the own p75 and p25.` },
    { exhibit: { type: 'table', title: 'Deriving the operating multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Own history', `Median ${n1(HPE.med)}x since Apr-2021 (range ${n1(HPE.min)}-${n1(HPE.max)}x). Before Apr-2024 ${n1(HPEpre.med)}x; since Apr-2024 ${n1(HPE24.med)}x; last 12 months ${n1(HPE12.med)}x; every fifth week ${n1(HPE5.med)}x. On ${ASOF_TXT}: ${n1(peNow)}x FY28E`, `Starting point: ${n1(HPE.med)}x`],
      ['2. Sector move', `Broking and wealth set (as used for Angel One and 360 ONE): median ${pc1(sectorPe)}. MOFSL's own reported P/E ${n1(MEDPE.MOTILALOFS)}x → ${n1(trailingPe)}x (${pc1(drPe.MOTILALOFS)}), distorted by treasury marks, not used`, `${n1(HPE.med)}x × ${(1 + sectorPe / 100).toFixed(3)} → **${M.base}x**`],
      ['3. Growth', `Operating PAT +${Math.round(opCagr)}% a year FY26-29E; asset and private wealth +21%`, `PEG ~${n1(M.base / opCagr)}x at ${M.base}x: undemanding`],
      ['4. Other sets', `AMCs ${pc(sens.amc)}, capital-market infrastructure ${pc(sens.capm)}, with Angel One ${pc(sens.angel)}, brokers only ${pc(sens.brok)}`, 'Sensitivities (rows below)'],
      ['5. Street and market', `UBS and ICICI Securities' segment multiples blend to ~21-23x on our Sep-28E segment PAT; the price pays ${n1(peSepNow)}x Sep-28E (ex-treasury, ex-HFC)`, `The street pays far more than MOFSL's own history`],
    ], source: `Company decks (treasury book, HFC net worth, segment PAT); Screener.in and NSE prices to ${ASOF_TXT}; GAM Research` } },
    { callout: `**Flag: a regime break.** The ex-treasury multiple was ${n1(HPEpre.med)}x before Apr-2024, when the treasury book was a third or more of the market value and the market paid little for the operating businesses; since the 2024 re-rating it has been ${n1(HPE24.med)}x (${n1(HPE12.med)}x in the last 12 months). The median since 2021 mixes the two, and more than half its weekly points (${HPEpre.n} of ${HPE.n}) are from the old regime. We publish on the rule (${M.base}x, {{dcf.tp|inr}}, ${rating}). **The value we would underwrite is ₹${n0(w24.tp)}-${n0(l12.tp)}** (post-2024 window with the same-window peer move, ${w24.mult}x / ${l12.mult}x), a HOLD: the business has changed (asset and private wealth now ~55% of operating PAT, from 42% in FY25, per the Q1FY27 call), so we think the recent window is the better guide. A reviewer should weigh which to publish.` },
    { exhibit: { type: 'table', title: 'Does the rating survive other windows and peer sets?', head: ['Choice', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: [
      ['**Base: since 1-Apr-2021, four peers**', `${n1(HPE.med)}x`, pc(sectorPe), `${M.base}x`, '{{dcf.tp|num}}', '{{dcf.upside|chg}}', rating], ...VAR.map(vr),
    ], source: 'GAM Research. Each row re-prices Sep-28E operating PAT ex-HFC, other parts unchanged; multiples to the nearest half-turn, targets to the nearest ₹10. Rows 1-2 use the post-break windows (flagged sensitivities)' } },
    { exhibit: { type: 'table', title: 'What other multiples, parts and discounts would give', head: ['Case', 'Own median', 'Sector move', 'Multiple', 'Target (₹)', 'vs price', 'Rating'], wide: [0], rows: VAR2.map(vr), source: 'GAM Research; broker segment multiples put on our Sep-28E segment PAT (multiple shown = blended P/E on operating PAT ex-HFC)' } },
    { callout: `**What changes the rating.** ${flips.length} of the ${ALLV.length} cases change it: ${flips.map(v => `${v.name.charAt(0).toLowerCase() + v.name.slice(1)} (₹${n0(v.tp)}, ${v.rating})`).join('; ').replace(/Rs(?=\d)/g, '₹')}. The SELL rests on one judgement: that the operating businesses trade at ${M.base}x Sep-28E PAT in a year, against ${n1(peSepNow)}x today. At ${n1(multForSell)}x or more the call is a HOLD, at ${n1(multForBuy)}x or more a BUY; each turn is worth ~₹${n0(perTurn)} a share.` },
    { pair: [
      { type: 'line', title: `Ex-treasury forward P/E: ${n1(HPEpre.med)}x before 2024, ${n1(HPE24.med)}x since`, unit: '(Market value − treasury − 1.2x HFC book) ÷ next-year operating PAT ex-HFC (x)', x: fwdPeChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdPeChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HPE.med, text: `Median: ${n1(HPE.med)}x` }, { v: M.base, text: `Target: ${M.base}x`, color: '#cf8f1f' }], source: 'Company decks; Screener.in and NSE prices; GAM arithmetic and estimates' },
      { type: 'hbar', title: 'The broking and wealth set re-rated by +18% (median)', unit: `Trailing P/E on ${ASOF_TXT} vs median since 30-Sep-2021 (%)`, x: ['MOTILALOFS', ...BASE, 'ANGELONE', ...AMC, ...CAPM].map(shortName), series: [{ name: 'Move', values: ['MOTILALOFS', ...BASE, 'ANGELONE', ...AMC, ...CAPM].map(s => Math.round(drPe[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM Research (four after MOFSL = base set; the rest = sensitivities; MOFSL\'s own move reflects treasury marks)' },
    ] },
    ...require('./MOTILALOFS.part5b').blocks,
  ],
};

module.exports = { street, valuation, risks: require('./MOTILALOFS.part5b').risks };
