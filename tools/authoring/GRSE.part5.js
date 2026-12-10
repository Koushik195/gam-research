// Garden Reach Shipbuilders report, part 5: street view and valuation (derivation, regime-break flag, sensitivities, bear case vs
// net cash, DCF, peers).
const X = require('./GRSE.ctx');
const { streetBlocks } = require('./valuation-blend');
const { D, F, V, A, n0, n1, pc, pc1, rup, ASOF_TXT, price, b, FM, OWN, OWNB, OWN23, OWNPRE, byFY, fwdNow, P, dr5, med5, SET, sector, subsets, k, shortName, MULT, ALT, altTp, epsSep, EVS, EVALL, EV_FROM, evK, evMULT, DCFALT, mv, rating, ST, latest, medTp, nBuy, shortDate, epsCagr, epsCagrHist, PEERS, DEF_EXCLUDED, netCashPs, netCashPs27 } = X;
const peMult = MULT.base, evMult = evMULT.base;
const vs = v => pc((v / price - 1) * 100);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ${nBuy} of ${latest.length} positive, median target ₹${n0(medTp)}; P/E on FY28E`,
  blocks: [
    { p: rup(D.street.summary) },
    { exhibit: { type: 'table', title: 'Older views superseded by the same brokers (not in the median)', head: ['Broker', 'Rating', 'Target (₹)', 'Date / note'], rows: D.street.older.map(([a, r, t, d]) => [a, r, n0(t), d]), source: 'Business Today (29-Apr-2026); Business Today (17-May-2026)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques.map(r => r.map(rup)), source: 'Broker notes, company calls and filings to 30-Sep-2026' } },
  ],
};

const rrTxt = s => `${shortName(s)} ${pc1(dr5[s])}`;
const row = (lbl, der, m, tp) => [lbl, der, `${m}x`, n0(tp), vs(tp)];
const sensRows = [
  row('**Base: own median since Apr-2021 × five-year peer move (the rule)**', `${n1(OWN.med)}x × ${k.toFixed(4)}`, peMult, V.tp),
  row('Post-break window: own median since 1-Apr-2024 × same-window peer move (1-Dec rule: sensitivity, flagged)', `${n1(OWNB.med)}x × ${(1 + subsets.breakWin / 100).toFixed(3)}`, ALT.postBreak, altTp.postBreak),
  row('Own median since 1-Apr-2023 × same-window peer move', `${n1(OWN23.med)}x × ${(1 + subsets.win23 / 100).toFixed(3)}`, ALT.since23, altTp.since23),
  row('Pre-break only (Apr-2021 to Mar-2024) × five-year move', `${n1(OWNPRE.med)}x × ${k.toFixed(4)}`, ALT.preBreak, altTp.preBreak),
  row('Shipyard sub-set move (MAZDOCK, COCHINSHIP)', `${n1(OWN.med)}x × ${(1 + subsets.shipyards / 100).toFixed(3)}`, ALT.shipyards, altTp.shipyards),
  row('Peer move without Mazagon Dock', `${n1(OWN.med)}x × ${(1 + subsets.noShipyards / 100).toFixed(3)}`, ALT.noShipyards, altTp.noShipyards),
  row('Peer move incl. the excluded COCHINSHIP, BEML, DATAPATTNS', `${n1(OWN.med)}x × ${(1 + subsets.withExcluded / 100).toFixed(3)}`, ALT.withExcluded, altTp.withExcluded),
  row('No sector move (own median only)', `${n1(OWN.med)}x`, ALT.noMove, altTp.noMove),
  row(`Street: median P/E multiple (${Math.min(...X.stMults)}-${Math.max(...X.stMults)}x FY28-29E) on our Sep-28E EPS`, '', X.stMult, X.tpAt(X.stMult)),
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${peMult}x Sep-28E earnings gives {{dcf.tp|inr}}, a SELL; the street needs both its multiple and its earnings`,
  blocks: [
    ...streetBlocks('GRSE', {
      rating,
      streetIntro: 'Brokers that disclose a method value GRSE on **P/E on FY28-29E earnings** (ICICI Direct 35x FY28E, HDFC Securities 35.5x FY28E, Antique 40x "core" 1HFY29E, adding cash separately). We use the same method on Sep-28E earnings (half FY28E, half FY29E). The "At our EPS" column applies each broker\'s multiple to our EPS for its year: the gap to the street is both the multiple and the earnings.',
      street: ST.map(s => [`${s.broker} (${shortDate(s.date)})`, s.rating, s.tp, s.method || 'n.d.', s.multiple || '–', s.on || '–', rup(s.thesis || '')]),
      ourThesis: 'A capable, customer-funded warship yard at the top of its earnings cycle, with the next big order unsigned',
      streetSource: rup(D.street.src),
      derivationIntro: 'We start from the stock\'s own one-year-forward P/E since April 2021 (the house window; no trough years), adjust it by how far the defence peer set traded above its five-year medians on 30-Sep-2026, and nothing else (house rule §7c). Growth, peers and returns are checks; the re-rating is shown as a sensitivity and flagged.',
      derivation: [
        ['1. Its own history', `One-year-forward P/E: median ${n1(OWN.med)}x since Apr-2021 (trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none, EPS rose every year FY21-26 and our FY28E is 79% of FY27E'}); 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; by fiscal year ${[2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000} ${n1(byFY(y).med)}x`).join(', ')}; ${n1(fwdNow)}x on ${ASOF_TXT} on our FY28E`, `Starting point: ${n1(OWN.med)}x`],
        ['2. Sector move', `Defence peers (HAL.ctx.js set, GRSE excluded) vs their five-year median trailing P/E on ${ASOF_TXT}: ${SET.map(rrTxt).join(', ')}; median ${pc1(sector)}. GRSE itself ${pc1(dr5.GRSE)}`, `${n1(OWN.med)}x × ${k.toFixed(4)} = ${n1(OWN.med * k)}x → **${peMult}x**`],
        ['3. Growth (check)', `EPS grew ${Math.round(epsCagrHist)}% a year in FY21-26; we forecast ${n1(epsCagr)}% a year for FY26-29E (FY27 peak, FY28 dip as P-17A and ASW craft end)`, 'Falling EPS does not justify a premium'],
        ['4. Peers (check)', `Trailing P/E: ${SET.map(s => `${shortName(s)} ${n1(P[s].pe)}x`).join(', ')}; GRSE ${n1(P.GRSE.pe)}x`, `${peMult}x Sep-28E is below every peer's trailing P/E: GRSE has the lowest margin and the thinnest book`],
        ['5. Returns (check)', `ROE ${n1(A.roe[b])}% in FY26 against a ${n1(V.ke)}% cost of equity; ~{{F.roe.2|pct}} by FY29E on our forecasts`, 'High returns, but on a small, advance-funded equity base'],
        ['6. Regime break (flag)', `Forward P/E was 8-20x from Apr-2021 to mid-2024 and 25-58x since. Since 1-Apr-2024 the median is ${n1(OWNB.med)}x; peers moved ${pc1(subsets.breakWin)} against their own same-window medians → ${ALT.postBreak}x, ₹${n0(altTp.postBreak)}`, 'Not used for the target (1-Dec decision); still a SELL'],
      ],
      derivationSource: `Screener.in (prices, EPS and P/E history to ${ASOF_TXT}); HAL.ctx.js peer set; GAM Research`,
      history: { field: 'eps', from: '2021-04-01', median: OWN.med, label: `Median since Apr-2021: ${n1(OWN.med)}x`, title: `One-year-forward P/E: our ${peMult}x vs history`, yearStep: 1 },
      crossNote: `**What the cross-checks tell us.** EV/EBITDA (${evMult}x Sep-28E EBITDA plus net cash) gives ₹${n0(mv('ev').value)}: ${evMult}x is the ${n1(EVS.med)}x median of GRSE's own forward EV/EBITDA since ${shortDate(EV_FROM)} (before that, the market value was close to the cash, so EV was tiny or negative) times the same-window peer move (${evK.toFixed(3)}). The DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) is lower because revenue falls in FY28E and capex for the new yards consumes cash, so the explicit free cash flow is negative and the terminal value is more than all of the enterprise value. With working capital on new revenue at −10% or 0% of sales (smaller advances), our replica gives ₹${n0(DCFALT.owc10)} and ₹${n0(DCFALT.owc0)}. The market price embeds a large, fast-arriving order pipeline (NGC, P-17B) that a 12.5% discount rate on our numbers does not capture.`,
    }),
    { exhibit: { type: 'table', title: 'What else the multiple could be (sensitivities; the base follows the rule)', head: ['Approach', 'Derivation', 'Multiple', 'Target (₹)', 'vs CMP'], wide: [0], rows: sensRows, source: 'GAM Research; Screener.in P/E series; peers per HAL.ctx.js' } },
    { callout: `**Regime-break flag (1-Dec decision).** GRSE re-rated from 8-20x forward earnings (2021 to mid-2024) to 25-58x since. The house rule (median since Apr-2021) gives ${n1(OWN.med)}x; the post-2024 window gives ${n1(OWNB.med)}x, but the defence peers have since fallen ${pc1(subsets.breakWin).replace(/^[+−]/, '')} below their own post-2024 medians, so the same method lands on ${ALT.postBreak}x and ₹${n0(altTp.postBreak)} (${vs(altTp.postBreak)}): still a SELL. The rating holds under every window and every peer subset we show; only the street's multiple on the street's earnings (35x × ICICI Direct's FY28E ₹81.3 ≈ ₹2,850) supports today's price.` },
    { callout: `**The bear case against net cash (open method question, shown, not changed).** Our bear value is {{scen.bear.tp|inr}} (${MULT.bear}x the bear Sep-28E EPS of ₹${n1(epsSep.bear)}; ${MULT.bear}x is GRSE's 25th-percentile forward P/E since 2021 × the sector move). Net cash was ~₹${n0(netCashPs)} a share at Mar-2026 and is ~₹${n0(netCashPs27)} a share at Mar-2027E in our model, so the bear value sits above net cash, unlike Mazagon Dock's. Most of that cash is customer advances owed back as ships, so we would not treat it as a floor.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (75th-percentile forward P/E since 2021 × the sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr (FY27-29E); EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${peMult}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th-percentile forward P/E since 2021 × the sector move: the 2021-23 regime).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed defence peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', '5-yr median P/E', 'vs median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'GRSE' ? '**Garden Reach Shipbuilders**' : `${shortName(p.symbol)}${DEF_EXCLUDED[p.symbol] ? ' (excl.)' : ''}`, n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), med5[p.symbol] ? n1(med5[p.symbol]) : '–', dr5[p.symbol] == null ? '–' : pc1(dr5[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Excluded from the sector move: ${Object.entries(DEF_EXCLUDED).map(([s, why]) => `${shortName(s)} (${why})`).join('; ')}.` } },
  ],
};
module.exports = { street, valuation };
