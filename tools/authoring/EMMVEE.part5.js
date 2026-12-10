// Emmvee report, part 5: street view and valuation (since-listing derivation, peer widening, sensitivities, DCF, peers).
const X = require('./EMMVEE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, P, drW, dr5, medW, med5, SET, PEERS, sectorW, sectorEv, evSec, peSec, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, EVJ, EVA, evMULT, ALTEV, altEvTp, ebSep, ncSep27, evNow, evNow28, evW, medEvW, mv, rating, ST, latest, medTp, nBuy, nHold, nSell, epsCagr, IPO } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const ev = s => `${shortName(s)} ${pc1(evW[s])}`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${ST.length} positive, median target ₹${n0(medTp)}; mostly EV/EBITDA on FY28E`,
  blocks: [
    { p: `Of the ${ST.length} brokers with a dated view before 30-Sep-2026, ${nBuy} are positive and ${nSell} negative (Ambit, Sell, 24-Sep-2026). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median of the ${latest.length} published targets is ₹${n0(medTp)} (LSEG median ₹345 on 16-Jul-2026, five analysts, all Buy). Four of the five that disclose a method use EV/EBITDA: Anand Rathi 8.4x FY28E, JM Financial 7.5x FY28E, HDFC Securities 8x FY28E, Jefferies ~9x forward at its initiation (Jan-2026). The bulls argue Emmvee is the most profitable and least indebted maker, trading at a ~30-50% discount to Waaree and Premier. Ambit, the only bear, argues that cell oversupply has come early and that 14x FY28E P/E is enough for a small company without adjacencies.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const sensRows = [
  ['**Base: own EV/EBITDA median since listing (18-Nov-2025) × same-window EV/EBITDA move of the eight peers**', `${n1(EVS.med)}x × ${kEv.toFixed(3)}`, `${evMult}x`, n0(V.tp), up(V.tp)],
  ['Own median since 1-Jan-2026 (first six weeks dropped) × same-window move', `${n1(EVJ.med)}x × ${(1 + evSec.J / 100).toFixed(3)}`, `${ALTEV.jan26}x`, n0(altEvTp.jan26), up(altEvTp.jan26)],
  ['Own median since 1-Apr-2026 (after FY26 results) × same-window move', `${n1(EVA.med)}x × ${(1 + evSec.A / 100).toFixed(3)}`, `${ALTEV.apr26}x`, n0(altEvTp.apr26), up(altEvTp.apr26)],
  [`Solar-only sub-set (Waaree, Premier: ${pc1(evSec.solar)})`, `${n1(EVS.med)}x × ${(1 + evSec.solar / 100).toFixed(3)}`, `${ALTEV.solarOnly}x`, n0(altEvTp.solarOnly), up(altEvTp.solarOnly)],
  [`Four solar makers incl. Vikram and Saatvik (${pc1(evSec.solar4)})`, `${n1(EVS.med)}x × ${(1 + evSec.solar4 / 100).toFixed(3)}`, `${ALTEV.solar4}x`, n0(altEvTp.solar4), up(altEvTp.solar4)],
  [`Capital-goods-only sub-set (BHEL.ctx.js six: ${pc1(evSec.cap)})`, `${n1(EVS.med)}x × ${(1 + evSec.cap / 100).toFixed(3)}`, `${ALTEV.capGoodsOnly}x`, n0(altEvTp.capGoodsOnly), up(altEvTp.capGoodsOnly)],
  ['No sector move (own median only; = bull multiple)', `${n1(EVS.med)}x`, `${ALTEV.noMove}x`, n0(altEvTp.noMove), up(altEvTp.noMove)],
  ['Street multiples on our EBITDA: JM 7.5x / HDFC 8x / Anand Rathi 8.4x / Jefferies 9x', '', '7.5x / 8x / 8.4x / 9x', `${n0(altEvTp.jm75)} / ${n0(altEvTp.hdfc8)} / ${n0(altEvTp.ar84)} / ${n0(altEvTp.jef9)}`, `${up(altEvTp.jm75)} / ${up(altEvTp.hdfc8)} / ${up(altEvTp.ar84)} / ${up(altEvTp.jef9)}`],
  [`P/E cross-check: own forward P/E median ${n1(OWN.med)}x since listing × P/E move ${pc1(sectorW)} on Sep-28E EPS ₹${n1(epsSep.base)}`, `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x P/E`, n0(mv('pe').value), up(mv('pe').value)],
  [`P/E with no sector move / since 1-Apr-2026`, '', `${ALT.noMove}x / ${ALT.apr26}x P/E`, `${n0(altTp.noMove)} / ${n0(altTp.apr26)}`, `${up(altTp.noMove)} / ${up(altTp.apr26)}`],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMult}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the price already assumes today's margins last`,
  blocks: [
    ...streetBlocks('EMMVEE', {
      rating,
      streetIntro: 'Four of the five brokers that disclose a method value Emmvee on **EV/EBITDA** (7.5-9x, mostly FY28E); Ambit uses a DCF. We do the same as the majority: **EV/EBITDA on Sep-28E EBITDA** (half FY28E, half FY29E), plus net cash at Sep-27E (here net debt, as the 6 GW plant is built on debt). P/E on Sep-28E EPS is our relative cross-check.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp || null, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'Best-in-class maker earning a cell-scarcity rent that rivals are competing away; price already reflects it',
      streetSource: 'JM Financial (29-Apr-2026) and HDFC Securities (9-Aug-2026) notes; Business Today (13-Mar, 24-Sep-2026); Reuters via Zerodha (Jan-Jul 2026); CNBC-TV18 (20-Aug-2026); n.d. = not disclosed',
      derivationTitle: `Our target multiple: ${evMult}x Sep-28E EV/EBITDA, and why`,
      derivationIntro: `Emmvee listed on 18-Nov-2025, 10.5 months before our as-of date, so there is no five-year or even one-year history. Following the recently-listed rule (§7c; WAAREEENER, PREMIERENE, HYUNDAI, HDBFS) we take the median of its own one-year-forward EV/EBITDA on every close since listing (which is also the 12-month window) and adjust it by how far the peers' EV/EBITDA at 30-Sep-2026 sits against their own medians over the same window. No IPO-premium months are skipped: it listed at ₹219.40 against a ₹${IPO.price} issue price. The listed solar peers are too few, so the set is widened (thin-peer rule) exactly as in the Waaree and Premier reports. Nothing else is added (§7c).`,
      derivation: [
        ['1. Its own history', `One-year-forward EV/EBITDA on all ${EVS.n} closes since listing (EV = market value on 69.2 cr post-IPO shares + borrowings incl. leases − cash and investments at the last reported year end; Mar-2025 pro forma for the ₹${n0(IPO.netProceedsCr)} cr net IPO proceeds): median ${n1(EVS.med)}x; 25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x. On ${ASOF_TXT}: ${n1(evNow)}x our FY27E, ${n1(evNow28)}x our FY28E. Trough years: none (EBITDA rose every year since FY23)`, `Starting point: ${n1(EVS.med)}x`],
        ['2. Window and regime check', `Forward EBITDA is FY27E for closes to Mar-2026 and FY28E after; the multiple stayed in a ${n1(EVS.min)}-${n1(EVS.max)}x band (median ${n1(EVJ.med)}x from Jan-2026, ${n1(EVA.med)}x from Apr-2026). The price rose ${Math.round((price / IPO.price - 1) * 100)}% from the issue price because expected EBITDA rose, not because the multiple re-rated: no regime break`, 'Rule as written; other windows = sensitivities'],
        ['3. Sector move (same window)', `Peers' EV/EBITDA vs their own median since 18-Nov-2025 on ${ASOF_TXT}: ${SET.map(ev).join(', ')}; median ${pc1(sectorEv)}. Widened per the thin-peer rule: Waaree and Premier are the only usable listed solar makers (Vikram Solar and Saatvik listed 1-3 months before the window and their medians sit in their IPO-premium months; Websol loss-distorted); the BHEL.ctx.js capital-goods set is added. Emmvee itself ${pc1(evW.EMMVEE)}`, `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x → **${evMult}x**`],
        ['4. Net debt and minorities', `Net debt at Sep-27E ₹${n0(-ncSep27)} cr (½ Mar-27E + ½ Mar-28E, engine), as the 6 GW plant and the start of the wafer plant are built. No minorities: all subsidiaries are 100% owned`, `−₹${n0(-ncSep27 / X.shares)} a share`],
        ['5. Growth (check)', `EBITDA ₹56 cr (FY23) to ₹${n0(A.ebitda[b])} cr (FY26); we forecast {{F.ebitdaGrowth.0|pct}} / {{F.ebitdaGrowth.1|pct}} / {{F.ebitdaGrowth.2|pct}} for FY27-29E, EPS ~${Math.round(epsCagr)}% a year to FY29E but flat in FY29E`, 'Growth slows as the rent fades: no premium'],
        ['6. Peers (check)', `Trailing EV/EBITDA on ${ASOF_TXT}: Waaree ${n1(P.WAAREEENER.evEbitda)}x, Premier ${n1(P.PREMIERENE.evEbitda)}x, Vikram ${n1(P.VIKRAMSOLR.evEbitda)}x, Saatvik ${n1(P.SAATVIKGL.evEbitda)}x; Emmvee ${n1(P.EMMVEE.evEbitda)}x`, 'In the middle of the solar range'],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 (on post-IPO equity), {{F.roe.2|pct}} in FY29E, against a ${n1(V.ke)}% cost of equity`, 'Returns stay above the cost of equity, but are falling'],
      ],
      derivationSource: `Screener.in (prices, EBITDA, balance sheets and EV/EBITDA history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}) gives ₹${n0(mv('pe').value)}: ${peMult}x is Emmvee's ${n1(OWN.med)}x forward P/E median since listing times the peers' P/E move over the same window (${pc1(sectorW)}). The two relative methods agree within ~10%. The DCF (₹${n0(dcfR)}) is far lower: at a ${n1(V.ke)}% cost of equity, with the margin fading to 15% as the cell rent is competed away and capex staying high, cash flows support well under today's price. The street's higher targets come from higher FY28E EBITDA (JM ₹3,330 cr, HDFC ₹3,937 cr) and 7.5-9x multiples that are above the ${n1(EVS.med)}x at which the stock itself has traded on forward EBITDA since listing.`,
    }),
    { exhibit: { type: 'table', title: 'Sum of the parts behind the target (base case)', head: ['Part', 'Basis', '₹ crore', '₹ per share'], rows: [
      ['Operations', `Sep-28E EBITDA ₹${n0(ebSep)} cr × ${evMult}x`, n0(ebSep * evMult), n0(ebSep * evMult / X.shares)],
      ['Add: net cash (negative = net debt) at Sep-27E', '½ Mar-27E + ½ Mar-28E (engine)', n0(ncSep27), n0(ncSep27 / X.shares)],
      { hl: true, cells: ['**Equity value / target**', '', `**${n0(ebSep * evMult + ncSep27)}**`, '**{{dcf.tp|inr}}**'] },
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in prices, balance sheets and EV/EBITDA series; peers per deep.json / BHEL.ctx.js' } },
    { callout: `**Why the answer is SELL on every own-history window.** Every window and peer sub-set gives ${Math.min(ALTEV.solarOnly, ALTEV.solar4)}-${ALTEV.noMove}x and ₹${n0(Math.min(altEvTp.solarOnly, altEvTp.solar4))}-${n0(altEvTp.noMove)}, all below the price. Only the street's own multiples (7.5-9x) on our EBITDA reach ₹${n0(altEvTp.jm75)}-${n0(altEvTp.jef9)}. Earnings matter as much: each ₹250 cr of Sep-28E EBITDA moves the target by ~₹${n0(250 * evMult / X.shares)}.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${evMULT.bull}x EV/EBITDA (own median, no sector move) on Sep-28E EBITDA.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMult}x Sep-28E EBITDA of ₹${n0(ebSep)} cr less net debt.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${evMULT.bear}x (25th percentile ${n1(EVS.p25)}x × the sector move) on Sep-28E EBITDA.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (engine; negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since 18-Nov-25', 'vs that median', 'Five-year median P/E', 'vs five-year', 'EV/EBITDA (x)', 'Median EV/EBITDA since 18-Nov-25', 'vs that median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'EMMVEE' ? '**Emmvee**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), medW[p.symbol] ? n1(medW[p.symbol]) : '–', drW[p.symbol] == null ? '–' : pc1(drW[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), medEvW[p.symbol] ? n1(medEvW[p.symbol]) : '–', evW[p.symbol] == null ? '–' : pc1(evW[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Vikram Solar and Saatvik Green shown for reference (sensitivity only: listed Aug/Sep-2025). Five-year medians since 30-Sep-2021 (solar names since listing).` } },
  ],
};
module.exports = { street, valuation };
