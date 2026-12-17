// MedPlus report, part 5: the street and the valuation (EV/EBITDA on Sep-28E EBITDA, leases as debt; multiple = own forward
// EV/EBITDA median since 1-Apr-2022 x the retail-sector move over the same window; P/E and DCF cross-checks; regime flag; peers).
const X = require('./MEDPLUS.ctx');
const { D, F, V, n0, n1, pc, pc1, price, mv, EVS, EVB, EV12, EVPRE, PES, PEB, FM, byFY, secEv, secPe, kEv, kPe, evW, peW, evB, subsets, ownEv, P, PEERS, USED, medEv, shortName,
  evMULT, MULT, ALT, ebSep, ndSep, epsSep, tpEv, tpPe, rating, ST, kn, ar, nm, medTp, ASOF_TXT, troughYears, evSepNow, evNow, peSepNow, shares } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const row = (label, mult, what) => [label, what, `${mult}x → ₹${n0(tpEv(mult))}`];
const drTxt = (s, d = evW) => `${shortName(s)} ${pc1(d[s])}`;
const EXCL = Object.keys(D.peers.excluded);
const rentShare = X.FY26.rent / X.A.ebitda[X.b] * 100;
const opSep = (X.opEbitdaF[1] + X.opEbitdaF[2]) / 2, leaseSep = X.BS.leaseTotal + 600; // lease liabilities at Sep-28E: Mar-26 plus ~Rs240 cr a year of net additions (our capex line less principal repaid)
const preX = (evMULT.base * ebSep - leaseSep) / opSep;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: all Buy, but targets were cut 25-30% in a week; median ₹${n0(medTp)}, and both visible methods are EV/EBITDA`,
  blocks: [
    { p: rs(`Three broker views published after the Q1FY27 results (21-Jul-2026) could be found. Keynote Capitals: Buy, ₹${n0(kn.tp)} (17x FY27E EV/EBITDA; ₹1,166 at 20x in May). Arete Securities: Buy, ₹${n0(ar.tp)} (15x; ₹1,204 at 20x in February). Nomura: Buy, ₹${n0(nm.tp)}, unchanged, as reported by Business Today; we have not seen the note or its method. The median is ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} above the ${ASOF_TXT} close of ₹${n0(price)}. ${D.street.methodSummary}`) },
    { p: rs(`**What they argue.** Keynote: ${kn.thesis} Arete: ${ar.thesis} Nomura: ${nm.thesis}`) },
    { p: rs(`**Consensus.** ${D.consensus.note}`) },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [rs(c)]), source: 'Broker notes as cited; company filings; GAM Research' } },
  ],
};

const sensRows = [
  row('**Post-break window (regime flag):** own forward EV/EBITDA since 1-Apr-2024', ALT.evPost, `Median ${n1(EVB.med)}x since Apr-2024 × the same peers' move against their medians since Apr-2024 (${pc1(subsets.evPost)}: ${USED.map(s => drTxt(s, evB)).join(', ')})`),
  row('**Last 12 months**', ALT.ev12, `Median ${n1(EV12.med)}x since Oct-2025 × the peers' 12-month move (${pc1(subsets.ev12)})`),
  row('MedPlus\'s own de-rating instead of the sector\'s', ALT.evOwn, `MedPlus's trailing EV/EBITDA on Screener is ${pc1(ownEv)} vs its own median since Apr-2022`),
  row('From the listing date (IPO months included)', ALT.evListed, `Median ${n1(X.EVL.med)}x from Dec-2021 × ${kEv.toFixed(3)}`),
  row('Vishal Mega Mart added (listed Dec-2024)', ALT.evVmm, `Move ${pc1(subsets.evVmm)}`),
  row('Retail set without Bata India (the largest fall)', ALT.evExBata, `Move ${pc1(subsets.evExBata)}`),
  row('Apollo Hospitals\' move instead (owner of Apollo Pharmacy; mostly hospitals)', ALT.evApollo, `Apollo's EV/EBITDA is ${pc1(subsets.evApollo)} vs its median since Apr-2022. ${D.peers.apolloNote}`),
  row('No sector move (bull multiple)', evMULT.bull, `${n1(EVS.med)}x on base EBITDA`),
  ['Street multiples: Arete 15x, Keynote 17x', 'Applied to our Sep-28E EBITDA and net debt (they apply them to earlier periods)', `₹${n0(tpEv(15))} / ₹${n0(tpEv(17))}`],
  ['P/E cross-check on the post-break window', `Own forward P/E median ${n1(PEB.med)}x since Apr-2024 × peers' P/E move (${pc1(subsets.pePost)})`, `${ALT.pePost}x → ₹${n0(tpPe(ALT.pePost))}`],
  ['Growth view', `EBITDA ~${Math.round((Math.pow(F.ebitda[2] / X.A.ebitda[X.b], 1 / 3) - 1) * 100)}% a year FY26-29E, faster than most retail peers`, 'not applied (§7c)'],
  ['Returns view', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'not applied (§7c)'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the market already pays ${n1(evSepNow)}x`,
  blocks: [
    { h: 'How the street values MedPlus' },
    { p: `Both brokers whose method we can see use EV/EBITDA on EBITDA after Ind AS 116 (rent excluded from costs), so that is our primary method: enterprise value ÷ Sep-28E EBITDA (half FY28E, half FY29E: what the market will look at in September 2027). To be consistent, lease liabilities are counted as debt: EV = market value + lease liabilities − cash and bank deposits. This matters here: rent is about ${Math.round(rentShare)}% of this EBITDA, so a multiple on it looks lower than the same value on the company's own after-rent operating EBITDA: our ${evMULT.base}x is roughly ${Math.round(preX)}x on that basis (enterprise value without leases ÷ our estimate of after-rent operating EBITDA). "At our numbers" applies each broker's multiple to our Sep-28E EBITDA of ₹${n0(ebSep)} cr and our net debt of ₹${n0(ndSep)} cr.` },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'At our numbers (₹)', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [`${s.broker} (${shortDate(s.date)})${s.pre ? (s.stale ? ' – stale' : ' – superseded') : ''}`, s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', /^\d/.test(s.multiple || '') ? n0(tpEv(parseFloat(s.multiple))) : '–', rs(s.thesis)]),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA**', `**${evMULT.base}x**`, '**Sep-28E**', '**{{dcf.tp|num}}**', 'A good store model with a thin margin and a governance scare; our derived multiple is about what the market already pays'] },
    ], source: 'Keynote Capitals (28-Jul-2026 and earlier); Arete Securities via investmentguruindia.com (24-Jul-2026 and earlier); Nomura via Business Today (22-Jul-2026). Street median = the three targets standing after Q1.' } },
    { h: `Our target multiple: ${evMULT.base}x, and why` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own forward EV/EBITDA (base)', `Listed Dec-2021; we skip the IPO months and start on 1-Apr-2022 (4.5 years). EV (market value + lease liabilities and bank debt − cash and bank deposits at the last year-end) ÷ next fiscal year's EBITDA on every weekly close (reported FY24-26, ours for FY27-28E): median ${n1(EVS.med)}x (25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${EVS.n} weeks). By forward year: ${[2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000} ${n1(byFY(y - 1).ev)}x`).join(', ')}. Trough years: ${troughYears.length ? troughYears.join(', ') : 'none'} (FY23 EPS was 52% of FY22, just above the half-of-peak test; EPS stayed positive, so the turnaround rule does not apply)`, `**Starting point: ${n1(EVS.med)}x**`],
      ['2. Sector move (same window)', `Retail peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 1-Apr-2022: ${USED.map(s => drTxt(s)).join(', ')}; median ${pc1(secEv)}. Excluded: ${rs(EXCL.map(s => `${shortName(s)} (${D.peers.excluded[s].split(':')[0].replace(/\.$/, '')})`).join('; '))}. MedPlus is not in the house set, so all five are used`, `× ${kEv.toFixed(3)}`],
      ['3. Regime break (1-Dec decision)', `MedPlus's forward EV/EBITDA was ${n1(EVPRE.med)}x before Apr-2024 and ${n1(EVB.med)}x since (last 12 months ${n1(EV12.med)}x). Its trailing multiple is ${pc1(ownEv)} vs its own median, against ${pc1(secEv)} for peers: part of the fall is stock-specific. The post-break window gives ${ALT.evPost}x (₹${n0(tpEv(ALT.evPost))}); the last 12 months ${ALT.ev12}x (₹${n0(tpEv(ALT.ev12))})`, 'Published on the rule; flagged; sensitivity rows'],
      ['4. Growth vs the street', `Our FY28E EBITDA ₹${n0(F.ebitda[1])} cr vs Keynote's ₹${n0(kn.ebitda.FY28E)} cr; EBITDA growth ~${Math.round((Math.pow(F.ebitda[2] / X.A.ebitda[X.b], 1 / 3) - 1) * 100)}% a year FY26-29E`, 'No adjustment (§7c)'],
      ['5. Peers', `Retail peer median trailing EV/EBITDA ${n1(X.medOf(USED.map(s => P[s].evEbitda)))}x; MedPlus ${n1(P.MEDPLUS.evEbitda)}x (30-Sep close) with the lowest margin in the set`, 'MedPlus trades at a wide discount to the set'],
      ['6. Returns', 'ROE {{F.roe.1|pct}} in FY28E vs a {{dcf.ke|n1}}% cost of equity', 'About the cost of capital: no case for a premium'],
      ['7. Result (nearest half-turn)', `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x`, `**${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep)} cr**`],
      ['8. Bull / bear', `Bull: no sector move (${n1(EVS.med)}x). Bear: 25th percentile, moved (${n1(EVS.p25)}x × ${kEv.toFixed(3)})`, `${evMULT.bull}x / ${evMULT.bear}x`],
    ], source: `Screener.in weekly prices and EV/EBITDA series to ${ASOF_TXT}; company cash and bank deposits; GAM estimates for FY27-28E EBITDA` } },
    { exhibit: { type: 'table', title: 'From multiple to target (base case, Sep-28E)', head: ['', '₹ crore'], rows: [
      [`Sep-28E EBITDA (half FY28E ₹${n0(F.ebitda[1])} cr, half FY29E ₹${n0(F.ebitda[2])} cr)`, n0(ebSep)], [`× ${evMULT.base}x = enterprise value`, n0(evMULT.base * ebSep)],
      ['Less: net debt incl. lease liabilities at Sep-28E (₹830 cr at Mar-26; rises with new leases)', n0(-ndSep)], ['Equity value', n0(evMULT.base * ebSep - ndSep)],
      { hl: true, cells: [`**Per share (${n1(shares)} cr shares), rounded to ₹5**`, '**{{dcf.tp|inr}}**'] },
    ], source: 'GAM Research. Minorities are negligible (−₹0.7 cr) and are not deducted.' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2022: median ${n1(EVS.med)}x; since Apr-2024 ${n1(EVB.med)}x; our ${evMULT.base}x`, unit: 'EV incl. leases ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }, { v: EVS.med, text: `Median: ${n1(EVS.med)}x`, color: '#6b7280' }], source: 'Screener.in weekly closes; reported EBITDA FY24-26; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target, cross-checks and the street vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Post-break window', 'Arete', 'Keynote', 'Nomura', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('ev').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), tpEv(ALT.evPost), ar.tp, kn.tp, nm.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research; broker notes as cited' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr less net debt ₹${n0(ndSep)} cr`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-39E after new leases, cost of capital {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** P/E gives ₹${n0(mv('pe').value)}: MedPlus's own forward P/E median since Apr-2022 is ${n1(PES.med)}x (the house function gives ${n1(FM.median)}x), moved by the peers' ${pc1(secPe)} to ${MULT.base}x on Sep-28E EPS of ₹${n1(epsSep.base)}. It is higher than the EV/EBITDA value because the P/E history is inflated by the low-profit years FY23-24 (forward P/E above 60x); on the post-break window it gives ₹${n0(tpPe(ALT.pePost))}. The DCF gives only ₹${n0(mv('dcf').value)}: when new leases are treated as the capital spending they are, free cash flow is thin (₹${n0(X.fcfAfterLeases('FY26'))} cr after rent in FY26), and a business earning about its cost of capital is not worth a large premium to invested capital at an {{dcf.ke|n1}}% discount rate. The DCF is harsh on any fast-growing store chain, but it is a warning that the multiple rests on margins rising, not on today's cash.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Multiple → value / share'], wide: [0, 1], rows: sensRows, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, peer sub-sets, post-break windows, own de-rating, growth and returns views are shown, not added to the base multiple.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${evMULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${evMULT.bear}x (25th percentile, moved).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: lease liabilities net of cash at Mar-27 (shown as negative net cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. FCFF after cash capex and new leases; leases treated as debt; beta 0.85; the engine discounts at the cost of equity (${n1(X.V.ke)}%).` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed retail peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/EBITDA (x)', 'Median EV/EBITDA since Apr-2022', 'vs median', 'P/E (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'MEDPLUS' ? '**MedPlus**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : p.symbol === 'APOLLOHOSP' ? ' (sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.evEbitda != null ? n1(p.evEbitda) : '–', medEv[p.symbol] != null ? n1(medEv[p.symbol]) : '–', evW[p.symbol] != null ? pc(evW[p.symbol]) : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; median trailing EV/EBITDA from 1-Apr-2022 (Vishal Mega Mart from its Dec-2024 listing). Screener's EV for MedPlus uses its own cash line.` } },
  ],
};

module.exports = { street, valuation };
