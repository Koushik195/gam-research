// ABFRL report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ABFRL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, A, b, n0, n1, n2, pc1, price, evMULT, ALT, EVS, rating, buyBelow, sellAbove, medTp, ebSep, shares, secEv, ownEv, tpEv, evSepNow, Q1, sa, sq, V, SP, part, sotpPs,
  sotpUp, evSotp, ndSep, ndSep27, sens, TMRW_ADJ, BS, fcfAfterLeases, bookPs, hi52, segMULT, sotpUnmoved } = X;
const tpEv27 = m => (m * ebSep - ndSep27) / shares;
const pantTurn = part('Pantaloons').metric / shares, holdAt = price * 0.95, PM = segMULT.pant.base;
const perRev = F.seg.pant.revenue[1] * 0.01 * 0.157 * PM / shares; // 1% of Pantaloons FY28E revenue at its margin and multiple
const perMargin = part('Pantaloons').metric / 15.8 * PM / shares; // 100bp of Pantaloons margin at 9x (Sep-28E margin ~15.8%)
const s26 = sa('FY26'), s25 = sa('FY25');

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} at {{dcf.tp|inr}} once the sector's de-rating is in the multiples; the rating is sensitive to that one choice`,
  blocks: [
    { callout: `**What you are buying:** Pantaloons (${C.business.stores.pantaloonsStoresJun26} stores, ₹${n0(s26.pantEbitda)} cr of EBITDA), India's widest branded ethnic-wear portfolio (EBITDA up from ₹${n0(s25.ethEbitda)} cr to ₹${n0(s26.ethEbitda)} cr in FY26), a small luxury retailer and TMRW, which loses ~₹200 cr a year. As a group it lost ₹${n0(-C.fy26.pat)} cr in FY26 and used ~₹${n0(-fcfAfterLeases('FY26'))} cr of cash after capex, leases and interest. Management expects lower losses each year and free cash flow by FY29-30.` },
    { callout: `**What you are paying:** ₹${n0(X.mcap)} cr of market value plus ₹${n0(X.netDebtEngine)} cr of net debt and leases at Mar-26: ${n1(X.evNow)}x FY27E EBITDA and ${n1(evSepNow)}x Sep-28E on our numbers, against a median of ${n1(EVS.med)}x since Oct-2025. The share price is ₹${n1(price)}, down from ₹${n0(hi52)} within the last year and close to book value (₹${n1(bookPs)} a share, most of it goodwill and brands). Valued part by part on the brokers' multiples moved with the sector, the equity is worth ₹${n2(sotpPs)} a share (${pc1(sotpUp)}); on the brokers' multiples unmoved, ₹${n2(sotpUnmoved)}; on one multiple for the whole company, ₹${n0(tpEv(evMULT.base))}-${n0(tpEv27(evMULT.base))}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Pantaloons delivers high-single-digit like-to-like growth and holds its margin through the cost pressure', 'Medium', `Like-to-like growth (${Q1.ltlPantaloons}% in Q1FY27) and segment margin (${n1(sq('Q1FY27').pantEbitda / sq('Q1FY27').pantRev * 100)}%) in Q2-Q3`],
      ['Ethnic grows 20%+ in H2 and TCNS returns to growth', 'Medium', 'Q3FY27 ethnic revenue and EBITDA (₹160 cr in Q3FY26)'],
      ['TMRW loss narrows faster than our ₹172 cr for FY27E', 'Medium', 'Quarterly loss (₹42 cr in Q1FY27); brand-level cash profit in 12-18 months'],
      ['Cash use falls to the guided ₹500-550 cr a year', 'Medium', 'Standalone cash (~₹1,000 cr at Jun-2026; ~₹500 cr guided for Mar-2027)'],
      ['Luxury breaks even in H2FY27', 'Medium', 'Others segment EBITDA'],
    ], source: 'GAM Research; guidance from the Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Value-fashion competition and cost inflation cut Pantaloons\' growth or margin', 'Medium-High', `Each 1% of Pantaloons revenue ≈ ₹${n1(perRev)} a share; each 100bp of its margin ≈ ₹${n1(perMargin)} a share`],
      ['The market pays less for Pantaloons than our moved ' + PM + 'x', 'Medium', `Each turn of its multiple is ₹${n1(pantTurn)} a share`],
      ['Losses and cash use run for longer; another equity raise', 'Medium', `Net debt incl. leases rises ~₹${n0(ndSep - ndSep27)} cr a year on our numbers (~₹${n0((ndSep - ndSep27) / shares)} a share); the group raised ₹4,239 cr of equity in 2025`],
      ['TMRW does not break even', 'Medium', `Bear-case loss deduction ₹${n0(-TMRW_ADJ.bear)} cr; with no value for TMRW the parts give ₹${n0((SP.equity - part('TMRW').value) / shares)}`],
      ['Partners exercise put options', 'Low-Medium', `₹${n0(BS.nciPutLiability)} cr liability (₹${n1(BS.nciPutLiability / shares)} a share) payable in cash for stakes whose earnings we have not valued`],
      ['Goodwill and brand impairment', 'Low-Medium', `₹${n0(BS.goodwill + BS.otherIntangibles)} cr against net worth of ₹${n0(BS.equityOwners)} cr; non-cash, but it would cut book value`],
      ['The stock-specific de-rating persists', 'Medium', `Own-move multiple ${ALT.evOwn}x gives ₹${n0(tpEv(ALT.evOwn))}-${n0(tpEv27(ALT.evOwn))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is sensitive to one choice.** Brokers' segment multiples moved by the retail sector's de-rating (${segMULT.pant.base}x Pantaloons, ${segMULT.eth.base}x ethnic): ₹${n2(sotpPs)}, ${pc1(sotpUp)}, SELL. The same multiples unmoved (9x, 9.5x): ₹${n2(sotpUnmoved)}, ${pc1((sotpUnmoved / price - 1) * 100)}, BUY. One multiple for the whole company (${evMULT.base}x): ₹${n0(tpEv27(evMULT.base))} or ₹${n0(tpEv(evMULT.base))} depending on the net-debt date, HOLD or SELL. The house rule puts the sector move in the base, so the rating is ${rating}.`,
      `**The margin is thin.** HOLD starts at ₹${n2(holdAt)}; our unrounded value is ₹${n2(sotpPs)}, about ${n2((holdAt - sotpPs) / pantTurn)} of a turn on Pantaloons' multiple away. The unrounded value sits a fraction below the midpoint between ₹40 and ₹45, so the rounded target is ₹${V.tp}; the rating is read off the unrounded ${pc1(sotpUp)}. On today's numbers the stock is a BUY below ~₹${n1(buyBelow)}, a HOLD up to ~₹${n1(sellAbove)} and a SELL above that.`,
      `**Where we differ from the street:** the four standing targets (median ₹${n0(medTp)}) were set when the stock was ₹61-67, before it fell to ₹${n1(price)} with no company announcement that we found. Our enterprise value (₹${n0(evSotp)} cr) is below Motilal Oswal's ₹13,900 cr because we carry the sector's de-rating, deduct TMRW's remaining losses and ServiceNow's stake; on a thin equity slice that is the difference between ₹60 and ₹${n0(sotpPs)}.`,
      `**Why not lower:** the stock already trades close to book value and below every broker target except Ambit's ₹25, and the bull case (brokers' multiples unmoved, better delivery) is ₹${SC_TP('bull')}. **Why not higher:** the group loses money in every forecast year, each year of delay costs about ₹${n0((ndSep - ndSep27) / shares)} a share in extra net debt, the DCF is negative and the bear case is ₹${SC_TP('bear')}.`,
      `**What would change our mind:** Q2-Q3FY27 showing Pantaloons' like-to-like growth below mid-single digits, or cash use above the guided ₹500-550 cr, would confirm the SELL. Two quarters of Pantaloons like-to-like growth in high single digits with the margin held, ethnic growth above 20% in H2 and cash use within guidance would argue for the brokers' multiples unmoved, and a BUY.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue FY26', v: `₹${n0(A.sales[b])} cr`, d: `FY29E ₹${n0(F.sales[2])} cr on our numbers` },
      { k: 'Loss after tax, FY26', v: `₹${n0(-C.fy26.pat)} cr`, d: `EBITDA before other income ₹${n0(A.ebitda[b])} cr` },
      { k: 'Cash used after leases and interest, FY26', v: `₹${n0(-fcfAfterLeases('FY26'))} cr`, d: `net debt incl. leases ₹${n0(X.netDebtCo)} cr at Mar-26` },
      { k: 'Sum of the parts, unrounded', v: `₹${n2(sotpPs)}`, d: `brokers' multiples unmoved ₹${n0(sotpUnmoved)}; whole company ₹${n0(tpEv(evMULT.base))}-${n0(tpEv27(evMULT.base))}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
function SC_TP(k) { return X.SC[k].tp; }

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Demerger / ex-date', 'ABFRL split off its Madura lifestyle brands into ABLBL; holders on 22-May-2025 got one ABLBL share per ABFRL share, and ABFRL\'s price fell by the value that left.'],
      ['Continuing operations', 'The businesses ABFRL still owns. FY25 is restated to exclude Madura from revenue and costs.'],
      ['Like-to-like growth', 'Sales growth of stores open in both periods.'],
      ['OWND / TMRW / TCNS', 'Pantaloons\' value-fashion format (formerly Style Up) / the subsidiary that owns digital-first brands / the women\'s ethnic brands W, Aurelia, Wishful, Elleven and Folksong, acquired in 2023.'],
      ['Ind AS 116 / right-of-use asset', 'Accounting rule that puts leased stores on the balance sheet; rent becomes depreciation plus interest, so EBITDA excludes it.'],
      ['Pre-Ind AS EBITDA', 'EBITDA after deducting store rent as if Ind AS 116 did not apply. Our model uses post-Ind AS EBITDA and counts leases as debt.'],
      ['EV/EBITDA, EV/sales', 'Enterprise value (market value plus debt and lease liabilities, less cash) ÷ EBITDA, or ÷ revenue for businesses that do not yet make a profit.'],
      ['Sum of the parts (SOTP)', 'Each business valued separately and added up, less net debt and other holders\' claims.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward figures the market will look at in September 2027.'],
      ['Put option / non-controlling interest', 'A partner\'s right to sell its stake to ABFRL at an agreed formula / the share of a subsidiary owned by others.'],
      ['CCPS', 'Compulsorily convertible preference shares: ServiceNow\'s investment in TMRW, which will convert into TMRW equity.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own median multiple over the same window, on the valuation date.'],
      ['DCF / cost of capital', 'Discounted cash flow valuation; the cost of capital is the required annual return used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY25': 'First year on today\'s perimeter (continuing operations; Madura shown as discontinued).',
  'otherIncome@FY25': `Includes a ₹${n0(C.fy25.exceptional)} cr gain on revaluing the Tarun Tahiliani stake, net of the associate's loss; reported other income ₹${n0(C.fy25.otherIncome)} cr.`,
  'pat@FY25': 'Continuing operations, owners\' share (company EPS −₹5.12). The reported total, with Madura, was a loss of ₹456 cr.',
  'otherIncome@FY26': `Reported ₹${n0(C.fy26.otherIncome)} cr, shown net of the ₹40 cr wage-code charge and the ₹29 cr associate loss.`,
  'pat@FY26': `Owners' share; the group loss was ₹${n0(-C.fy26.pat)} cr, of which ₹${n0(-C.fy26.nci)} cr fell on minorities.`,
  'cfo@FY25': 'Includes the Madura business (cash flows were not restated).',
  'sales@Q3FY26': 'Festive and wedding quarter: ethnic revenue ₹703 cr, EBITDA ₹160 cr.',
  'otherIncome@Q4FY26': 'Includes a ₹83 cr derivative gain in TMRW\'s associate (Q4FY26 presentation).',
  'sales@Q1FY27': `+${n1((Q1.revenue / Q1.revenueLY - 1) * 100)}%: Pantaloons like-to-like ${Q1.ltlPantaloons}%, ethnic +4% (fewer wedding dates).`,
  'pat@Q1FY27': `Owners' share; group loss ₹${n0(-Q1.pat)} cr after a ₹${n0(-Q1.tax)} cr tax credit.`,
  'sales@FY27E': 'GAM: Pantaloons +9%, ethnic +11%, TMRW +16%, luxury +22%.',
  'pat@FY27E': 'Before tax credit and minorities: the engine books neither on losses.',
  'capex@FY27E': 'Cash capex ₹320 cr + net new leases ₹1,350 cr + working capital ₹100 cr.',
};

module.exports = { risks, glossary, statementNotes };
