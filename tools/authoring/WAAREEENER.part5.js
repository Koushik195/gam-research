// Waaree Energies report, part 5: street view and valuation (since-listing derivation, peer widening, sensitivities, DCF, peers).
const X = require('./WAAREEENER.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, ASOF_TXT, price, b, OWN, OWNL, OWNJ, OWN12, FMH, byFY, fwdNow, fwd27, trailPe, P, drW, dr5, medW, med5, SET, PEERS, sectorW, sectorL, sectorJ, sector12, sector5, sectorEv, solarW, capW, k, kEv, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, mv, rating, ST, latest, medTp, medTpPost, nBuy, nHold, nSell, epsCagr, WRTL, peSer } = X;
const peMult = MULT.base, evMult = evMULT.base, up = t => pc((t / price - 1) * 100);
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const dcfR = Math.round(mv('dcf').value / 10) * 10;
const tr0 = peSer.find(x => x[0] >= '2025-03-01');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${ST.length} positive, median target ₹${n0(medTp)}; mostly EV/EBITDA on FY28E`,
  blocks: [
    { p: `Of the ${ST.length} brokers with a dated view before 30-Sep-2026, ${nBuy} are positive, ${nHold} neutral and ${nSell} negative (Jefferies, ₹2,430). Targets run from ₹${n0(Math.min(...latest.map(s => s.tp)))} to ₹${n0(Math.max(...latest.map(s => s.tp)))}; the median of the ${latest.length} published targets is ₹${n0(medTp)} (₹${n0(medTpPost)} for those after the Q1 results). Disclosed methods are mostly EV/EBITDA on FY28E, Mar-28E or Jun-28E: PL 10x (stating an implied 19x FY28E P/E), Emkay 12.5x in a sum of the parts (minorities at 20x P/E), Nomura 13x, MOSL 10-13x by business. After Q1 brokers cut targets by 0-11% and FY27E EPS by up to 10%, and argued the miss was temporary (cell ramp, US lines, exports).` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source'], wide: [0], rows: D.critiques, source: 'Broker notes, company calls and filings to 30-Sep-2026; GAM Research' } },
  ],
};

const { EVL, EVJ, EV12, evSec, evW, medEvW, ALTEV, altEvTp, ebSep, ncSep27, MIN_BOOK, evNow, fwdEv } = X;
const rrTxt = (s, m) => `${shortName(s)} ${pc1(m[s])}`;
const sensRows = [
  ['**Base: own EV/EBITDA median since 1-Mar-2025 × same-window EV/EBITDA move of the seven peers; minorities at book**', `${n1(EVS.med)}x × ${kEv.toFixed(3)}`, `${evMult}x`, n0(V.tp), up(V.tp)],
  ['Own median since listing (incl. IPO-premium months) × same-window move', `${n1(EVL.med)}x × ${(1 + evSec.L / 100).toFixed(3)}`, `${ALTEV.listing}x`, n0(altEvTp.listing), up(altEvTp.listing)],
  ['Own median since 1-Jan-2025 × same-window move', `${n1(EVJ.med)}x × ${(1 + evSec.J / 100).toFixed(3)}`, `${ALTEV.jan25}x`, n0(altEvTp.jan25), up(altEvTp.jan25)],
  ['Last 12 months: own median since 1-Oct-2025 × same-window move', `${n1(EV12.med)}x × ${(1 + evSec.R12 / 100).toFixed(3)}`, `${ALTEV.last12}x`, n0(altEvTp.last12), up(altEvTp.last12)],
  [`Solar-only sub-set (Premier Energies: ${pc1(evSec.solar)})`, `${n1(EVS.med)}x × ${(1 + evSec.solar / 100).toFixed(3)}`, `${ALTEV.solarOnly}x`, n0(altEvTp.solarOnly), up(altEvTp.solarOnly)],
  [`Capital-goods-only sub-set (BHEL.ctx.js six: ${pc1(evSec.cap)})`, `${n1(EVS.med)}x × ${(1 + evSec.cap / 100).toFixed(3)}`, `${ALTEV.capGoodsOnly}x`, n0(altEvTp.capGoodsOnly), up(altEvTp.capGoodsOnly)],
  [`Peers' five-year EV/EBITDA move instead (${pc1(evSec.five)}; Premier since listing)`, `${n1(EVS.med)}x × ${(1 + evSec.five / 100).toFixed(3)}`, `${ALTEV.fiveYrMove}x`, n0(altEvTp.fiveYrMove), up(altEvTp.fiveYrMove)],
  ['No sector move (own median only; = bull multiple)', `${n1(EVS.med)}x`, `${ALTEV.noMove}x`, n0(altEvTp.noMove), up(altEvTp.noMove)],
  [`WRTL minorities at market less 20% (₹${n0(WRTL.minorityLess20)} cr) instead of book (₹${n0(MIN_BOOK)} cr)`, `${evMult}x`, `${evMult}x`, n0(altEvTp.wrtlMarket), up(altEvTp.wrtlMarket)],
  ['Street multiples on our EBITDA: PL 10x / Emkay 12.5x / Nomura 13x', '', '10x / 12.5x / 13x', `${n0(altEvTp.pl10)} / ${n0(altEvTp.emkay125)} / ${n0(altEvTp.nomura13)}`, `${up(altEvTp.pl10)} / ${up(altEvTp.emkay125)} / ${up(altEvTp.nomura13)}`],
  [`P/E cross-check: own forward P/E median ${n1(OWN.med)}x since Mar-2025 × P/E move ${pc1(sectorW)} on Sep-28E EPS ₹${n1(epsSep.base)}`, `${n1(OWN.med)}x × ${k.toFixed(3)}`, `${peMult}x P/E`, n0(mv('pe').value), up(mv('pe').value)],
  [`P/E with the solar-only move (${pc1(solarW)})`, '', `${ALT.solarOnly}x P/E`, n0(altTp.solarOnly), up(altTp.solarOnly)],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${evMult}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock is cheap only if FY28 earnings arrive`,
  blocks: [
    ...streetBlocks('WAAREEENER', {
      rating,
      streetIntro: 'Every broker that discloses a method values Waaree on **EV/EBITDA** (10-13x FY28E, Mar-28E or Jun-28E; Emkay and MOSL by business line); PL also states the implied P/E (19x FY28E). We do the same: **EV/EBITDA on Sep-28E EBITDA** (half FY28E, half FY29E), plus net cash at Sep-27E, less minorities at book. P/E on Sep-28E EPS after minorities is our relative cross-check.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp || null, s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis || '']),
      ourThesis: 'Scale leader in a policy-built market; FY28 earnings depend on the cell ramp and on rules holding',
      streetSource: 'Broker PDFs (PL 30-Jul, Emkay 31-Jul, MOSL 2-May-2026); Business Today (31-Jul-2026) for Nomura, Axis, Anand Rathi, JM, UBS, DAM, Jefferies; n.d. = not disclosed',
      derivationTitle: `Our target multiple: ${evMult}x Sep-28E EV/EBITDA, and why`,
      derivationIntro: 'Waaree listed on 28-Oct-2024, so there is no five-year history. Following the recently-listed rule (§7c; AETHER, EMCURE, HYUNDAI) we take the median of its own one-year-forward EV/EBITDA on every weekly close from 1-Mar-2025 (the four IPO-premium months skipped) and adjust it by how far the peers\' EV/EBITDA at 30-Sep-2026 sits against their own medians over the same window. The listed solar peers are too few, so the set is widened (thin-peer rule). Nothing else is added (§7c).',
      derivation: [
        ['1. Its own history', `One-year-forward EV/EBITDA, weekly, since 1-Mar-2025 (EV = market value + borrowings incl. leases − cash and investments + minorities at book, last reported year end; Mar-2024 pro forma for the IPO): median ${n1(EVS.med)}x (${EVS.n} weeks); 25th-75th percentile ${n1(EVS.p25)}-${n1(EVS.p75)}x; range ${n1(EVS.min)}-${n1(EVS.max)}x; ${n1(evNow)}x on ${ASOF_TXT} on our FY27E. Trough years: none (EBITDA has risen every year)`, `Starting point: ${n1(EVS.med)}x`],
        ['2. Window and regime check', `Listed 28-Oct-2024 at ₹1,503; first weekly close ₹2,890; Nov-2024 to Feb-2025 skipped as IPO-premium months. No regime break inside the window: forward EV/EBITDA stayed in a ${n1(EVS.min)}-${n1(EVS.max)}x band (forward P/E ${n1(OWN.min)}-${n1(OWN.max)}x)`, 'Rule as written; other windows = sensitivities'],
        ['3. Sector move (same window)', `Peers' EV/EBITDA vs their own median since 1-Mar-2025 on ${ASOF_TXT}: ${SET.map(s => rrTxt(s, evW)).join(', ')}; median ${pc1(sectorEv)}. Widened per the thin-peer rule: Premier Energies is the only usable listed solar maker (Websol loss-distorted; WRTL a subsidiary); the BHEL.ctx.js capital-goods set is added. Waaree itself ${pc1(evW.WAAREEENER)}`, `${n1(EVS.med)}x × ${kEv.toFixed(3)} = ${n1(EVS.med * kEv)}x → **${evMult}x**`],
        ['4. Minorities', `Consolidated EBITDA includes 100% of WRTL (74.46% owned) and other subsidiaries: minorities deducted at Mar-26 book, ₹${n0(MIN_BOOK)} cr (house default; the historical EV is built the same way). WRTL's 25.54% at market less 20% would be ₹${n0(WRTL.minorityLess20)} cr (sensitivity)`, `−₹${n0(MIN_BOOK / X.shares)} a share`],
        ['5. Growth (check)', `EBITDA ₹106 cr (FY22) to ₹${n0(A.ebitda[b])} cr (FY26); we forecast {{F.ebitdaGrowth.0|pct}} / {{F.ebitdaGrowth.1|pct}} / {{F.ebitdaGrowth.2|pct}} for FY27-29E, but EPS only ~${Math.round(epsCagr)}% a year as depreciation absorbs the growth`, 'Supports the EV multiple more than a P/E premium'],
        ['6. Peers (check)', `Trailing EV/EBITDA: Premier Energies ${n1(P.PREMIERENE.evEbitda)}x; capital goods ${EE(P)}; Waaree ${n1(P.WAAREEENER.evEbitda)}x`, 'At the bottom of the range'],
        ['7. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26, {{F.roe.1|pct}} in FY28E, against a ${n1(V.ke)}% cost of equity`, 'Returns fall towards the cost of equity during the capex wave'],
      ],
      derivationSource: `Screener.in (prices, EBITDA, balance sheets and EV/EBITDA history to ${ASOF_TXT}); BHEL.ctx.js peer set; GAM Research`,
      crossNote: `**What the cross-checks tell us.** P/E (${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}) gives ₹${n0(mv('pe').value)}: ${peMult}x is Waaree's ${n1(OWN.med)}x forward P/E median since Mar-2025 times the peers' P/E move over the same window (${pc1(sectorW)}). The two relative methods agree within ~4%. The DCF (₹${n0(dcfR)}) is far lower: at a ${n1(V.ke)}% cost of equity, with the margin fading to 15% as policy rents are competed away and capex staying at ~5% of revenue, the cash flows support only ~${Math.round(dcfR / price * 100)}% of today's price. The multiple-based answer is a bet that FY28-29 earnings hold up; the DCF is what happens if margins revert towards pre-ALMM levels over a decade.`,
    }),
    { exhibit: { type: 'table', title: 'Sum of the parts behind the target (base case)', head: ['Part', 'Basis', '₹ crore', '₹ per share'], rows: [
      ['Operations', `Sep-28E EBITDA ₹${n0(ebSep)} cr × ${evMult}x`, n0(ebSep * evMult), n0(ebSep * evMult / X.shares)],
      ['Add: net cash at Sep-27E', '½ Mar-27E + ½ Mar-28E (engine)', n0(ncSep27), n0(ncSep27 / X.shares)],
      ['Less: minorities', 'Mar-26 book (mainly WRTL\'s 25.54%)', n0(-MIN_BOOK), n0(-MIN_BOOK / X.shares)],
      { hl: true, cells: ['**Equity value / target**', '', `**${n0(ebSep * evMult + ncSep27 - MIN_BOOK)}**`, '**{{dcf.tp|inr}}**'] },
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in weekly prices, balance sheets and EV/EBITDA series; peers per deep.json / BHEL.ctx.js' } },
    { callout: `**Why the target is robust to the window but not to earnings.** Every window gives ${Math.min(ALTEV.last12, ALTEV.listing)}-${ALTEV.noMove}x and ₹${n0(Math.min(altEvTp.last12, altEvTp.listing))}-${n0(altEvTp.noMove)}, and P/E gives ₹${n0(mv('pe').value)}. The solar-only sub-set (Premier Energies, which de-rated ${Math.abs(Math.round(evSec.solar))}% against its own EV/EBITDA median) gives ${ALTEV.solarOnly}x and ₹${n0(altEvTp.solarOnly)}. The bigger swing is earnings: each ₹500 cr of Sep-28E EBITDA moves the target by ~₹${n0(500 * evMult / X.shares)}.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${evMULT.bull}x EV/EBITDA (own median, no sector move) on Sep-28E EBITDA.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMult}x Sep-28E EBITDA of ₹${n0(ebSep)} cr.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${evMULT.bear}x (25th percentile ${n1(EVS.p25)}x × the sector move) on Sep-28E EBITDA.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (engine)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Tax line includes the minorities\' share, so FCFF approximates the owners\' share.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'Median P/E since Mar-25', 'vs that median', 'Five-year median P/E', 'vs five-year', 'EV/EBITDA (x)', 'Median EV/EBITDA since Mar-25', 'vs that median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'WAAREEENER' ? '**Waaree Energies**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), medW[p.symbol] ? n1(medW[p.symbol]) : '–', drW[p.symbol] == null ? '–' : pc1(drW[p.symbol]), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), medEvW[p.symbol] ? n1(medEvW[p.symbol]) : '–', evW[p.symbol] == null ? '–' : pc1(evW[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Websol Energy shown for reference, excluded (${D.peers.excluded.WEBELSOLAR}). Waaree Renewable Technologies excluded (consolidated subsidiary). Five-year medians since 30-Sep-2021 (Premier and Waaree since listing).` } },
  ],
};
function EE(Pp) { return ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'].map(s => `${shortName(s)} ${n1(Pp[s].evEbitda)}x`).join(', '); }
module.exports = { street, valuation };
