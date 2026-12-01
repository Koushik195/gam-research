// Adani Enterprises report, part 6: multiple derivation, sensitivity rows, DCF detail, peers, risks and the honest summary,
// glossary and statement notes.
const X = require('./ADANIENT.ctx');
const { V, F, n0, n1, pc, price, shares, E, MULT, VAL, sotpAt, streetMult, dcfRows, DCF, dcfTp, dcfSens, dcfClaims, ASOF_TXT, medTp, rating, buyBelow, sellAbove, FM, mv, aptTxnMult, K, OTH, mofslDc } = X;
const D = VAL.D, NM = VAL.NAMES, SUB = VAL.SUB;
const rowTxt = d => d.rows.map(r => `${NM[r.sym]} ${n1(r.med)}x${r.first > '2021-06-30' ? ` (from ${r.first.slice(0, 7)})` : ''}`).join(', ');
const mvTxt = d => d.rows.map(r => `${NM[r.sym]} ${pc(r.evMove)}`).join(', ');
const step = (k, lab) => [`${lab}: level`, `Median one-year-forward EV/EBITDA, Apr-2021 to Mar-2025 (no trough years): ${rowTxt(D[k])}. Median of the set ${n1(D[k].level)}x (25th percentile ${n1(D[k].p25)}x)`, `${n1(D[k].level)}x`];
const stepMv = (k, lab) => [`${lab}: sector move`, `Trailing EV/EBITDA on ${ASOF_TXT} vs five-year median: ${mvTxt(D[k])}; median ${pc(D[k].move)} (P/E analogue ${pc(D[k].movePe)})`, `x ${(1 + D[k].move / 100).toFixed(3)} = ${n1(D[k].level * (1 + D[k].move / 100))}x → **${D[k].mult.base}x**`];
const each = (k, m) => n0(E[k] * m / shares * (k === 'apt' ? 1 - K.APT_OUT : 1));

const derivation = {
  id: 'derivation', nav: 'Multiple derivation', kicker: 'Valuation detail', title: 'Deriving the multiples: each business priced like its listed peers, as they trade today',
  blocks: [
    { exhibit: { type: 'table', title: 'Deriving the segment multiples (house rule, PLAYBOOK §4 and §7c)', head: ['Step', 'Evidence', 'Result'], wide: [1], rows: [
      ['1. Own history', `AEL's own forward EV/EBITDA median since Apr-2021 is ${n1(VAL.own.med)}x (trailing ${pc(VAL.ownMove.evMove)} vs its five-year median at ${ASOF_TXT}); forward P/E median ${n1(FM.median)}x, no trough years. It is a blend of very different businesses and was paid for the incubator story, so it cannot price a segment.`, 'Cross-check only'],
      step('tr', '2. Airports and roads'), stepMv('tr', '3. Airports and roads'),
      ['4. Why a transport set', 'GMR Airports is the only listed airport operator and IRB the only toll-road developer with a full history: one name each. Per the house rule for thin sets we widen to the transport-infrastructure group the market uses (adding Adani Ports and JSW Infrastructure, whose history starts at its Oct-2023 listing) and show the one-name sets as sensitivities', `GMR alone ${SUB.aptGmr.mult}x; IRB alone ${SUB.roadIrb.mult}x`],
      step('anil', '5. ANIL'), stepMv('anil', '6. ANIL'),
      step('nf', '7. Copper'), stepMv('nf', '8. Copper'),
      ['9. Mining services and IRM (broker-anchored)', `No listed MDO operator or coal trader. Motilal Oswal uses 12x for IRM and mining together (the only broker that discloses). The coal-mining set (Coal India ${n1(D.min.rows[0].med)}x, NMDC ${n1(D.min.rows[1].med)}x; GMDC excluded: trough years and net cash) gives ${D.min.mult.base}x`, `**12x** (IRM bear ${MULT.irm.bear}x)`],
      ['10. Data centres, other businesses, Jaiprakash', 'Data centres at AEL\'s share of AdaniConneX net assets (invested value; Motilal Oswal uses 30x EBITDA). Commercial mining, PVC, defence, water, media at segment assets (book), PVC FY27E capex at cost, Jaiprakash at the resolution-plan cost', 'Fixed values'],
      ['11. Bull / bear', 'Bull: no sector move. Bear: median of the peers\' 25th percentiles with the move; IRM at the coal miners\' multiple; book-value parts at half', `Airports ${MULT.apt.bull}x / ${MULT.apt.bear}x; ANIL ${MULT.anil.bull}x / ${MULT.anil.bear}x; copper ${MULT.cu.bull}x / ${MULT.cu.bear}x`],
      ['12. Against the street', `Motilal Oswal: airports 35x, ANIL 20x, data centres 30x, IRM and mining 12x, roads 11x, copper 10x. It pays a large premium to every listed peer for scale, growth and the expected listings`, `Our numbers at MOSL multiples: ₹${n0(streetMult)}`],
    ], source: `Screener.in prices, EBITDA and balance sheets to ${ASOF_TXT}; ADANIENT.val.js. EV = market value + borrowings (incl. leases) + minority interest − cash − investments. Sector moves use EV/EBITDA because the businesses are valued on EV/EBITDA (TORNTPHARM, RELIANCE precedent).` } },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Motilal Oswal\'s multiples on our numbers', 'Airports 35x, ANIL 20x, IRM and mining 12x, roads 11x, copper 10x, data centres ₹79,931 cr, nothing for the book-value parts', n0(streetMult)],
      ['Airports at the Sep-2026 private round', `${n1(aptTxnMult)}x Sep-28E EBITDA (US$18 bn pre-money plus airport debt)`, n0(sotpAt({ apt: aptTxnMult }))],
      ['Airports on GMR alone; roads on IRB alone', `${SUB.aptGmr.mult}x / ${SUB.roadIrb.mult}x`, n0(sotpAt({ apt: SUB.aptGmr.mult, road: SUB.roadIrb.mult }))],
      ['ANIL on the long-history makers only (Suzlon, Inox Wind)', `${SUB.anilLong.mult}x`, n0(sotpAt({ anil: SUB.anilLong.mult }))],
      ['P/E analogue of the sector moves', `Airports and roads ${D.tr.multPe}x, ANIL ${D.anil.multPe}x, copper ${D.nf.multPe}x`, n0(sotpAt({ apt: D.tr.multPe, road: D.tr.multPe, anil: D.anil.multPe, cu: D.nf.multPe }))],
      ['No sector move', `Airports and roads ${MULT.apt.bull}x, ANIL ${MULT.anil.bull}x, copper ${MULT.cu.bull}x`, n0(sotpAt({ apt: MULT.apt.bull, road: MULT.road.bull, anil: MULT.anil.bull, cu: MULT.cu.bull }))],
      ['IRM at the coal miners\' multiple', `${MULT.irm.bear}x instead of 12x`, n0(sotpAt({ irm: MULT.irm.bear }))],
      ['Book-value businesses at nothing (as the street)', `−₹${n0(OTH)} cr`, n0(sotpAt({ oth: 0 }))],
      ['Data centres at MOSL\'s value', `₹${n0(mofslDc)} cr instead of ₹${n0(K.DC_BOOK)} cr`, n0(sotpAt({ dc: mofslDc }))],
      ['Shareholder loans treated as equity (company definition)', `+₹${n0(K.SH_LOAN_MAR26)} cr (Mar-26)`, n0(sotpAt({ extra: K.SH_LOAN_MAR26 }))],
      ['Each 1x on airports / ANIL / copper', 'Sep-28E EBITDA x 1 (airports net of outside shareholders)', `${each('apt', 1)} / ${each('anil', 1)} / ${each('cu', 1)}`],
    ], source: 'GAM Research. Per PLAYBOOK §7c, these views are shown, not added to the base multiples.' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF (ours): consolidated free cash flow to the firm (₹ crore)', head: ['Year', 'Revenue', 'EBITDA margin', 'Capex', 'FCFF'], rows: dcfRows.map(r => [r.year, n0(r.sales), n1(r.margin) + '%', n0(r.capex), n0(r.fcff)]), source: 'GAM Research (engine FCFF; tax line includes minorities)' } },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore'], rows: [['PV of FY28-37E FCFF', n0(DCF.pv)], [`PV of terminal value (g ${n1(V.terminalGrowth)}%)`, n0(DCF.tv)], ['Net debt Mar-27E (bridge), leases and Jaiprakash dues, plus data centres and Jaiprakash at cost', n0(dcfClaims)], ['Equity value', n0(DCF.eq)], { hl: true, cells: ['**12-month DCF value per share (rounded)**', `**₹${n0(dcfTp)}**`] }, ['Terminal value share of EV', DCF.ev > 0 ? Math.round(DCF.tv / DCF.ev * 100) + '%' : 'n.m.']], source: `GAM Research; WACC ${n1(V.wacc)}% (engine cost of equity with beta ${X.AS.dcf.beta})` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): WACC down the side, terminal growth across', head: ['WACC \\ g', ...dcfSens.gs.map(g => n1(g) + '%')], rows: dcfSens.ws.map((w, i) => [n1(w) + '%', ...dcfSens.grid[i].map(v => n0(v || 0))]), source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed peers at the 30-Sep-2026 close', head: ['Company', 'Set', 'Market value (₹ cr)', 'P/E (x)', 'EV/EBITDA (x)', 'vs 5-yr median EV/EBITDA', 'Fwd EV/EBITDA median since 2021'], rows: [
      ...Object.entries(D).flatMap(([k, d]) => d.rows.map(r => [NM[r.sym], d.label, n0(VAL.P[r.sym].mcapCr), n1(r.pe), n1(r.ev), pc(r.evMove), n1(r.med) + 'x'])),
      { hl: true, cells: ['**Adani Enterprises**', 'Company', n0(VAL.P.ADANIENT.mcapCr), n1(VAL.P.ADANIENT.pe), n1(VAL.P.ADANIENT.evEbitda), pc(VAL.ownMove.evMove), n1(VAL.own.med) + 'x'] },
    ], source: `Screener.in trailing multiples scaled to the NSE close on ${ASOF_TXT}; forward medians from ADANIENT.val.js` } },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks and the honest summary', title: `${rating}: good assets, but the price already assumes the airports are worth 35x EBITDA`,
  blocks: [
    { exhibit: { type: 'table', title: 'Risks to our view', head: ['Risk', 'Direction', 'What it would do'], wide: [2], rows: [
      ['Airport listing or another private round at a higher value', 'Upside', `At the Sep-2026 round's ~${n1(aptTxnMult)}x the SOTP is ~₹${n0(sotpAt({ apt: aptTxnMult }))}; at Motilal Oswal's 35x ~₹${n0(sotpAt({ apt: 35 }))}`],
      ['Faster Navi Mumbai ramp and non-aero growth', 'Upside', `Every +10% on Sep-28E airport EBITDA adds ~₹${n0(E.apt * 0.1 * MULT.apt.base * (1 - K.APT_OUT) / shares)} a share at our multiple`],
      ['Market keeps paying the incubator premium', 'Upside', `AEL's own forward EV/EBITDA median (${n1(VAL.own.med)}x) on our Sep-28E EBITDA would justify roughly today's price`],
      ['Solar price war', 'Downside', `ANIL margin 4 points lower and growth 8 points slower (our bear case): −₹${n0((E.anil - E.anil * 0.8) * MULT.anil.base / shares)}+ a share`],
      ['Copper margins to custom-smelter norms', 'Downside', `1.5 points lower margin: −₹${n0(X.sep(X.seg('cu').revenue) * 0.015 * MULT.cu.base / shares)} a share`],
      ['Capex overruns, more equity', 'Downside', 'Each ₹10,000 cr of extra net debt is −₹74 a share; a further equity raise below our value dilutes'],
      ['Governance or sanctions events', 'Downside', 'OFAC showed the trading arm can fail compliance; lenders and partners react to group headlines (2023, 2024)'],
    ], source: 'GAM Research' } },
    { h: 'The honest summary' },
    { p: `**What you buy:** India's second-largest airport platform (Mumbai and the new Navi Mumbai), a growing mine-services business with decades-long contracts, an integrated solar and wind maker, a new copper smelter, toll roads, a data-centre joint venture and options on PVC, green hydrogen and Jaiprakash's assets, run by a group that has built and listed six large companies. **What you pay:** ₹${n0(price)}, ~${n1(X.mktEvE)}x Sep-28E EBITDA and ${n1(price / X.sep(F.eps))}x Sep-28E EPS, for a company whose free cash flow is deeply negative and whose recent profits came from selling assets. **Why not a BUY:** the street's ₹${n0(medTp)} needs airports at ~35x EBITDA and ANIL at ~20x, while the listed airport, port, toll-road and solar-equipment companies trade at 9-18x; even the Sep-2026 private round for the airports implies ~${n1(aptTxnMult)}x. **Why not worse:** the airports are a genuine franchise, EBITDA is compounding and listings could crystallise value at prices above peers. **How we would act:** ${rating} at {{dcf.tp|inr}}; we would buy below ₹${n0(buyBelow)} and turn neutral above ₹${n0(sellAbove)} only on our numbers; a listed airport price is the event that would make us revisit.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Incubator', 'A company that builds new businesses on its own balance sheet and then lists or demerges them.'],
      ['AAHL', 'Adani Airport Holdings Ltd, AEL\'s airports subsidiary.'],
      ['ANIL', 'Adani New Industries Ltd: solar (ingots, wafers, cells, modules), wind turbines and green hydrogen.'],
      ['IRM', 'Integrated resources management: AEL\'s imported-coal trading and logistics business.'],
      ['MDO', 'Mine developer and operator: AEL develops and runs mines for their owners and is paid per tonne.'],
      ['HAM / BOT / TOT', 'Road models: hybrid annuity (the government pays 40% of cost during construction and annuities after), build-operate-transfer (toll), toll-operate-transfer (buy the right to toll an existing road).'],
      ['ALMM', 'Approved List of Models and Manufacturers: the government list that decides which solar modules (and, from Jun-2026, cells) can be used in subsidised projects.'],
      ['TC/RC', 'Treatment and refining charges: what a custom copper smelter earns for processing concentrate.'],
      ['Aero / non-aero', 'Airport revenue from airlines and passengers\' regulated charges (aero) vs shops, food, parking, advertising and services (non-aero).'],
      ['AERA', 'Airports Economic Regulatory Authority: sets aero tariffs for each 5-year control period.'],
      ['OFAC', 'Office of Foreign Assets Control: the US Treasury office that enforces sanctions.'],
      ['QIP', 'Qualified institutional placement: a sale of new shares to institutions.'],
      ['Rights issue', 'New shares offered to existing shareholders in proportion to their holdings.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation. "Company definition" includes other income; "Screener basis" excludes it.'],
      ['EV/EBITDA', 'Enterprise value (market value + net debt + minority interest) divided by EBITDA.'],
      ['Sep-28E', 'Half FY28E plus half FY29E: the earnings the market will look at in September 2027, our target date.'],
      ['SOTP', 'Sum of the parts: each business valued separately, then added up, less net debt.'],
      ['Minority interest', 'The share of a subsidiary owned by other shareholders (e.g., AAI\'s 26% of Mumbai airport).'],
      ['Shareholder loans', 'Loans to AEL\'s companies from their shareholders; the company leaves them out of net debt, we do not.'],
      ['Sector move', 'How far a peer group\'s multiples sit above or below their own five-year medians on the as-of date (our §7c factor).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': '+84%: imported-coal prices peaked (IRM revenue ₹98,920 cr).',
  'sales@FY24': '−24%: coal prices and IRM volumes fell.',
  'ebitda@FY24': 'EBITDA margin doubles to 12% as ANIL (₹2,296 cr) and airports (₹2,437 cr) scale.',
  'otherIncome@FY25': 'Includes the ₹3,946 cr pre-tax gain on the 13.5% AWL stake sale.',
  'otherIncome@FY26': 'Includes ₹9,215 cr of exceptional gains (rest of AWL, cement units to Ambuja).',
  'dep@FY26': '₹6,135 cr (+46%): Navi Mumbai and the copper plant capitalised in Q4FY26.',
  'eps@FY26': 'Pro forma on 135.37 cr post-QIP shares (reported ₹72.31 on 129.15 cr weighted shares).',
  'pat@FY26': '₹9,339 cr to owners; about ₹2,520 cr before exceptional gains.',
  'sales@FY27E': 'Copper revenue ~3x at higher utilisation; airports +28%.',
  'interest@FY27E': `₹${n0(F.interest[0])} cr: Q1FY27 run-rate (₹2,421 cr a quarter) less the QIP saving.`,
  'pat@FY27E': 'No OFAC charge forecast (₹2,644 cr booked in Q1FY27); the tax line includes minorities.',
  'capex@FY27E': '₹40,000 cr guidance: airports ~₹17,000 cr, PVC ~₹9,000 cr.',
};

module.exports = { derivation, risks, glossary, statementNotes };
