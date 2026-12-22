// ABB India report, part 5: street view and valuation (derivation, regime-break flag, sensitivities, DCF, peers).
// streetBlocks() titles its first heading from the model name with " India Ltd" stripped ("ABB"), which would read as the Swiss
// parent: we remap that heading to "ABB India" here (as POWERGRID.part4.js does).
const X = require('./ABB.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, FM, OWN, OWNP, OWN12, OWNREP, byCY, fwdNow, fwd26, sepNow, trailPe, P, dr5, med5, evMed5, ev5, SET, PWR, PWR_NOTE, sectorP, sector12, FACTOR, k, kEv, pwr5, pwrEv, elec5, cap5, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, epsCagr, PEERS, eps26core, streetMult } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return `${+dd}-${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const CYS = [2021, 2022, 2023, 2024, 2025, 2026];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} Buy, ${nHold} Hold/Neutral, ${nSell} Reduce; median target ₹${n0(medTp)}; P/E of 55-75x`,
  blocks: [
    { p: `Five brokers published after the Q2CY26 results (1-27 Aug 2026): ${nBuy} positive (ICICI Direct, ₹8,835), ${nHold} neutral (MOSL ₹6,700, PL Capital ₹6,944) and ${nSell} negative (Emkay ₹7,600, Geojit ₹6,694). The median target is ₹${n0(medTp)}, ${up(medTp)} from the 30-Sep close of ₹${n0(price)}. All use P/E, at 55-75x on twelve-month EPS ending Jun-2028 to Dec-2028 (Geojit 64x on CY27E); the median multiple is ${streetMult}x. The bulls point to orders (+50%), data centres and capacity; the bears to margins and a valuation already above history. Street EPS for CY27E is ₹105-112; ours is ₹{{F.eps.1|n2}}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own median since 1-Apr-2021, EPS before one-offs (house rule) × five-year peer move**', `${n1(OWN.med)}x × ${k.toFixed(4)}`, `${peMult}x`, n0(V.tp), up(V.tp)],
  ['Post-break window: own median since 1-Jan-2024 × same-window peer move (sensitivity, flagged)', `${n1(OWNP.med)}x × ${(1 + sectorP / 100).toFixed(3)}`, `${ALT.postBreak}x`, n0(altTp.postBreak), up(altTp.postBreak)],
  ['Last 12 months: own median since 1-Oct-2025 × same-window peer move', `${n1(OWN12.med)}x × ${(1 + sector12 / 100).toFixed(3)}`, `${ALT.last12}x`, n0(altTp.last12), up(altTp.last12)],
  ['Reported EPS (house forwardMedian, one-offs included: CY22 and CY26 flattered) × peer move', `${n1(FM.median)}x × ${k.toFixed(4)}`, `${ALT.reported}x`, n0(altTp.reported), up(altTp.reported)],
  ['No sector move (own median only)', `${n1(OWN.med)}x`, `${ALT.noMove}x`, n0(altTp.noMove), up(altTp.noMove)],
  [`Power-equipment set (Siemens, Hitachi Energy, Siemens Energy, Honeywell: ${pc1(pwr5)})`, `${n1(OWN.med)}x × ${(1 + pwr5 / 100).toFixed(3)}`, `${ALT.powerSet}x`, n0(altTp.powerSet), up(altTp.powerSet)],
  [`Electrical sub-set (CG Power, Thermax, Cummins India: ${pc1(elec5)})`, `${n1(OWN.med)}x × ${(1 + elec5 / 100).toFixed(3)}`, `${ALT.electricalOnly}x`, n0(altTp.electricalOnly), up(altTp.electricalOnly)],
  [`Projects sub-set (L&T, Kalpataru, Triveni: ${pc1(cap5)})`, `${n1(OWN.med)}x × ${(1 + cap5 / 100).toFixed(3)}`, `${ALT.capGoodsOnly}x`, n0(altTp.capGoodsOnly), up(altTp.capGoodsOnly)],
  [`Street median multiple on our EPS: ${streetMult}x Sep-28E`, '', `${streetMult}x`, n0(X.tpAt(streetMult)), up(X.tpAt(streetMult))],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}; the 2024 re-rating decides the answer`,
  blocks: [
    ...streetBlocks('ABB', {
      rating,
      streetIntro: 'Brokers value ABB India on **P/E**, on twelve-month EPS ending Jun-2028 to Dec-2028. We use P/E on Sep-28E earnings (a quarter of CY27E plus three quarters of CY28E).',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'Orders are strong but margins recover slowly; the price already pays for a full recovery',
      streetSource: 'Broker PDFs (MOSL, PL Capital, ICICI Direct) and report summaries (Emkay Global, Geojit), all dated 1-27 Aug 2026',
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E median since Apr-2021 (house rule) on EPS before one-off gains, adjust it by how far the capital-goods peer set\'s P/E sits against its own five-year medians, and nothing else (§7c). Growth, peers and returns are checks; other windows are sensitivities.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E (price ÷ next calendar year's EPS before one-offs) since 1-Apr-2021, every fifth weekly close: median ${n1(OWN.med)}x; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by calendar year of the date ${CYS.map(y => `${y} ${n1(byCY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our CY27E. No trough years`, `Starting point ${n1(OWN.med)}x`],
        ['2. Regime break (flag)', `Forward P/E ~43-47x in 2021-23 (on EPS that later tripled), 74-95x since 2024. Post-Jan-2024 median ${n1(OWNP.med)}x; last 12 months ${n1(OWN12.med)}x. One-offs: CY21 ₹121 cr and CY22 ₹339 cr of gains, CY26 ₹1,442 cr Robotics gain, all excluded (reported-EPS median ${n1(FM.median)}x)`, 'Rule as written (house policy); post-break = sensitivity'],
        ['3. Sector move (five-year)', `Peers (BHEL.ctx.js set; ABB India outside it) vs their own five-year median P/E on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, dr5)).join(', ')}; median ${pc1(FACTOR.pe)}. ABB India itself ${pc1(dr5.ABB)}`, `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['4. Growth (check)', `EPS before one-offs rose from ₹20 (CY21) to ₹89 (CY24), then fell in CY25-26; we forecast ~${Math.round(epsCagr)}% a year CY25-28E (~${Math.round((Math.sqrt(F.eps[2] / eps26core) - 1) * 100)}% from the CY26E trough)`, `${peMult}x is ~${n1(peMult / epsCagr)}x CY25-28E growth`],
        ['5. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; ABB India ${n1(P.ABB.pe)}x (${n1(trailPe)}x on our continuing trailing EPS)`, 'Below CG Power only'],
        ['6. Returns (check)', `ROE ${n1(A.roe[b])}% in CY25 and {{F.roe.2|pct}} in CY28E against an ${n1(V.ke)}% cost of equity; about three-quarters of equity is cash`, 'Strong returns: support a premium, not a specific number'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is ABB India's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 times the peers' five-year EV/EBITDA move (${pc1(FACTOR.ev)}). It is ${pc(mv('ev').vsTarget)} from the target, close enough to confirm it. The DCF (₹${n0(dcfR)}) is far lower: at an ${n1(V.ke)}% cost of equity, 6% terminal growth and a margin fading to 15.5%, the cash flows support under half of today's price. Like most Indian capital-goods stocks since 2023, ABB India's price rests on the multiple the market pays for growth, not on cash flows we can see.`,
    }).map(x => (x.h && /^How the street values /.test(x.h) ? { ...x, h: 'How the street values ABB India' } : x)),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in price and EPS history; peers per BHEL.ctx.js; power-equipment set per the brief' } },
    { callout: `**Regime-break flag.** The base follows the house rule (since-Apr-2021 window), which mixes two regimes: ~45x forward earnings in 2021-23 (with hindsight EPS that grew far faster than the market then expected) and 74-95x since 2024. On the post-Jan-2024 window alone the same method gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}, a BUY); on the last 12 months ${ALT.last12}x and ₹${n0(altTp.last12)}. House policy is to publish on the rule and show the post-break window as a sensitivity. The rating depends on this choice: a reader who believes the 2024 re-rating is permanent should read ABB India as a BUY on our earnings.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th percentile since Apr-2021 × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (CY26-28E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile × the sector move) on Sep-28E EPS of ₹${n1(epsSep.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of CY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Dec-26E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Capital-goods peers and the power-equipment sensitivity set at the 30-Sep-2026 close', head: ['Company', 'Year end / listed', 'Market value (₹ cr)', 'Last FY revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs 5-yr median', 'EV/EBITDA (x)', '5-yr median EV/EBITDA', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ABB' ? '**ABB India**' : shortName(p.symbol), p.symbol === 'ABB' ? 'December; 1949 company' : PWR_NOTE[p.symbol] || 'March; long listed', n0(p.mcapCr), p.revenue ? n0(p.revenue) : '– (18-month period)', p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), evMed5[p.symbol] ? n1(evMed5[p.symbol]) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; capital-goods set per BHEL.ctx.js (P/E move ${pc1(FACTOR.pe)}, EV/EBITDA ${pc1(FACTOR.ev)}); power-equipment set is a sensitivity only (P/E move ${pc1(pwr5)}, EV/EBITDA ${pc1(pwrEv)}): Siemens' P/E is inflated by its smaller post-demerger earnings, Siemens Energy India has 15 months of history and Hitachi Energy India's five-year median includes its low-earnings FY22-23. ABB India's trailing P/E is Screener's chart value; on our continuing-operations EPS it is ${n1(trailPe)}x.` } },
  ],
};
module.exports = { street, valuation };
