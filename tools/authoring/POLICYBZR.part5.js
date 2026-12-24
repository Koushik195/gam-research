// PB Fintech report, part 5: the street and the valuation (P/E on Sep-28E EPS; multiple = own forward P/E median since 1-Apr-2024
// (turnaround rule) x the platform and capital-market peers' P/E move over the same window; DCF cross-check; peers).
const X = require('./POLICYBZR.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, PES, PE25, PE12, PEpre, byFY, secPe, kPe, peW, pe25, pe12, subsets, ownPeW, P, PEERS, USED, EXCL, INS, PLAT, CAPM,
  medPeW, maxFrom, shortName, peMULT, ALT, epsSep, tpPe, rating, ST, medTp, medPost, medPostAlt, hd, be, mo, ASOF_TXT, FROM, epsTrough, peSepNow, peNow, epsBy, dcf25, impliedMargin, marginForTp } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const mvTxt = (s, d = peW) => `${shortName(s)} ${pc1(d[s])}`;
const rowPe = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpPe(mult))}`];
const WHY = D.peers.excluded;
const post = ST.filter(s => s.postDraft), pre = ST.filter(s => !s.postDraft);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street after the draft: nine targets from ₹1,085 to ₹1,950, median ₹${n0(medPost)}; most cut by a quarter to a half`,
  blocks: [
    { p: rs(`${D.street.methodSummary} ${D.street.consensus} The nine targets published between the draft (23-Sep) and ${ASOF_TXT} have a median of ₹${n0(medPost)}, ${pc((medPost / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}. One conflict matters: Business Today reported Macquarie at Outperform ₹1,950 on 28-Sep, while an aggregator lists a cut to ₹1,150 on 30-Sep that we could not confirm; with ₹1,150 the median would be ₹${n0(medPostAlt)}. Including the four older targets not yet updated by our as-of date, the median is ₹${n0(medTp)}.`) },
    { h: 'After the draft' },
    { bullets: post.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}${s.prev && s.prev !== s.tp ? `, from ₹${n0(s.prev)}` : ''}):** ${s.thesis}`)) },
    { h: 'Before the draft (not updated by 30-Sep-2026)' },
    { bullets: pre.map(s => rs(`**${s.broker} (${shortDate(s.date)}, ${s.rating} ₹${n0(s.tp)}):** ${s.thesis}`)) },
  ],
};

const sensRows = [
  rowPe('**Post-draft: the multiple the market pays today**', ALT.postDraft, `₹${n0(price)} ÷ Sep-28E EPS ₹${n1(epsSep)} = ${n1(peSepNow)}x. The regime-break view: if the draft has reset what the market will pay, there is no upside`),
  rowPe('**Since 1-Apr-2025** (FY24 EPS of ₹1.5 was near zero)', ALT.pe25, `Median ${n1(PE25.med)}x × peers' move against their medians since Apr-2025 (${pc1(subsets.pe25)})`),
  rowPe('**Last 12 months**', ALT.pe12, `Median ${n1(PE12.med)}x since Oct-2025 × peers' 12-month move (${pc1(subsets.pe12)})`),
  rowPe('Platforms only (Info Edge, IndiaMART)', ALT.plat, `Move ${pc1(subsets.plat)}: ${PLAT.map(s => mvTxt(s)).join(', ')}`),
  rowPe('Capital-market platforms only (CDSL, CAMS, KFin)', ALT.capm, `Move ${pc1(subsets.capm)}: ${CAPM.map(s => mvTxt(s)).join(', ')}`),
  rowPe('Set without Info Edge', ALT.exNaukri, `Move ${pc1(subsets.exNaukri)}; Info Edge's P/E swings with fair-value gains on its stakes (incl. PB Fintech)`),
  rowPe('Listed insurers instead (counterparties, not platforms)', ALT.ins, `Move ${pc1(subsets.ins)}: ${INS.filter(s => P[s]).map(s => mvTxt(s)).join(', ')}`),
  rowPe('PB Fintech\'s own move instead of the sector\'s', ALT.peOwn, `Trailing P/E ${pc1(ownPeW)} vs its own median since Apr-2024 (Screener's trailing series, which ran in the hundreds while profit was small)`),
  rowPe('HDFC Securities\' implied 61x on our FY28E EPS', 61, `61x × FY28E ₹${n1(F.eps[1])}; their pre-draft EPS was ₹${n1(hd.eps.FY28E)}`),
  ['DCF with a 25% long-run EBITDA margin (we use 18%)', 'Same sales path; margin fades from FY29E to 25% by year 15', `₹${n0(dcf25)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the market pays ${n1(peSepNow)}x, and our DCF says much less`,
  blocks: [
    { h: 'How the street values PB Fintech' },
    { p: `The brokers who disclose a method split between a DCF (MOSL; Bernstein until 30-Sep) and P/E on a later year (Bernstein 25x FY30E from 30-Sep; HDFC Securities' ₹${n0(hd.tp)} implied 61x FY28E). A DCF cannot be derived from the house rule, and the published platform reports (Eternal, Nykaa) use P/E with the same platform peers, so P/E on Sep-28E EPS (half FY28E, half FY29E) is our primary method and the DCF is the cross-check, shown in full below.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [6], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.postDraft ? '' : ' – pre-draft'}`, s.rating, n0(s.tp), s.method, s.multiple || '–', s.on || '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${peMULT.base}x**`, '**Sep-28E**', 'The franchise survives the caps; FY28 earnings fall and recover; the rule-derived multiple leaves modest upside'] },
    ], source: 'Broker targets as reported by CNBC-TV18, IndyaSpeak, Business Today, NewsKarnataka, Investing.com, Trendlyne and HDFC Securities (dates as shown). n.d. = method not disclosed in the report we found.' } },
    { h: `Our target multiple: ${peMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; turnaround rule)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Window (turnaround rule)', `EPS FY22-26: −18.5, −10.8, +1.5, +7.7, +14.5. FY24 is the first full year of profit, so the own window starts on 1-Apr-2024. Before that forward EPS was negative or near zero`, '**Own window: 1-Apr-2024 to 30-Sep-2026**'],
      ['2. Own forward P/E', `Price ÷ next full-year EPS on every weekly close: median ${n1(PES.med)}x (25th-75th percentile ${n1(PES.p25)}-${n1(PES.p75)}x; range ${n1(PES.min)}-${n1(PES.max)}x; ${PES.n} weeks). By forward year: FY26 ${n1(byFY(2026).med)}x, FY27 ${n1(byFY(2027).med)}x, FY28 ${n1(byFY(2028).med)}x. Trough years: ${epsTrough.length ? epsTrough.join(', ') : 'none'}. Regime break: the FY28 figures divide pre-draft prices by our post-draft EPS, which inflates them; to 18-Sep the median was ${n1(PEpre.med)}x`, `**Starting point: ${n1(PES.med)}x**`],
      ['3. Sector move (same window)', `Peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Apr-2024: ${USED.map(s => mvTxt(s)).join(', ')}; median ${pc1(secPe)}. Excluded: ${EXCL.filter(s => s !== 'POLICYBZR').map(s => `${shortName(s)} (${WHY[s].split(';')[0]})`).join('; ')}`, `× ${kPe.toFixed(3)}`],
      ['4. Growth vs the street', `Our Sep-28E EPS ₹${n1(epsSep)} vs HDFC Securities' pre-draft FY28E ₹${n1(hd.eps.FY28E)}; post-draft notes cut FY28 by 30-56%`, 'No adjustment (§7c)'],
      ['5. Peers today', `Peer median trailing P/E ${n1(X.medOf(USED.map(s => P[s].pe)))}x; PB Fintech ${n1(P.POLICYBZR.pe)}x trailing (Screener)`, 'PB is priced for growth even after the fall'],
      ['6. Result (nearest half-turn)', `${n1(PES.med)}x × ${kPe.toFixed(3)} = ${n1(PES.med * kPe)}x`, `**${peMULT.base}x Sep-28E EPS of ₹${n1(epsSep)}**`],
      ['7. Bull / bear', `Bull: no sector move (${n1(PES.med)}x). Bear: 25th percentile, moved (${n1(PES.p25)}x × ${kPe.toFixed(3)})`, `${peMULT.bull}x / ${peMULT.bear}x`],
    ], source: `Screener.in weekly prices and P/E series to ${ASOF_TXT}; GAM estimates for FY27-28E EPS` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2024: median ${n1(PES.med)}x; ${n1(peNow)}x FY28E today`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwdPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwdPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: peMULT.base, text: `Our multiple: ${peMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY25-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-check and the street vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'DCF', 'Post-draft multiple', 'Last 12 months', 'Street median (post-draft)', 'Bernstein', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('dcf').value), tpPe(ALT.postDraft), tpPe(ALT.pe12), medPost, be.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-check', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-42E, cost of equity {{dcf.ke|n1}}%, g 6%, plus net cash', '–', '{{dcf.blend.methods.1.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-check tells us.** Our DCF gives ₹${n0(mv('dcf').value)}, ${pc(mv('dcf').vsTarget)} vs the target and well below the share price. With the same sales path, the price needs a long-run EBITDA margin of ~${Math.round(impliedMargin)}% and our target ~${Math.round(marginForTp)}%, against 7.5% in FY26 and 18% in our DCF. A marketplace with an 80%-contribution renewal book could earn margins like that in the old regime; under capped commissions it is much harder. The rule says the market's own multiple, de-rated with the sector, leaves ${Math.round(V.upside)}% upside; the market's post-draft multiple and the DCF both say there is none. We publish on the rule and flag both.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 24-Nov / 1-Dec decisions, other windows, peer sub-sets, own moves and post-break multiples are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${peMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Caps from FY28 broadly as drafted, partly offset; revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; ${peMULT.base}x Sep-28E EPS.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${peMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash and investments after leases at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Beta 1.2; operating cash flow only (interest income enters through net cash); 25% tax from FY29E; working capital at ~23% of incremental revenue (receivables). Rounded to ₹10 here; ₹${n0(mv('dcf').value)} before rounding elsewhere.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', `Median P/E since Apr-2024`, 'vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'POLICYBZR' ? '**PB Fintech**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : INS.includes(p.symbol) ? ' (sensitivity only)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', medPeW[p.symbol] != null ? n1(medPeW[p.symbol]) : '–', peW[p.symbol] != null ? pc(peW[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians of Screener's P/E series from ${FROM}. Insurers' revenue and margin are not comparable with platforms.` } },
  ],
};

module.exports = { street, valuation };
