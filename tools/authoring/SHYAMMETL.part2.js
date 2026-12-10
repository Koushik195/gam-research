// Shyam Metalics and Energy report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SHYAMMETL.ctx');
const { C, D, n0, n1, A26, F, segSep, ebSep, vaShare26, price } = X;
const B = C.business, CP = B.capacity, PX = B.postExpansion, PW = B.power, H = C.history, EV = D.events, I = D.industry;
const pctOf = (v, t) => n1(v / t * 100) + '%';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Ore to metal in eastern India: carbon steel earns three-quarters of the profit; stainless, CRM, alloys and aluminium the rest',
  blocks: [
    { p: `Shyam Metalics and Energy (SMEL) is a Kolkata-based, Agarwal-family-controlled metals group with seven plants in West Bengal, Odisha, Madhya Pradesh and Jharkhand. It reports a single segment (iron and steel), but its presentations split FY26 by product line. **Carbon steel** (₹${n0(A26.carbonRev)} cr revenue; EBITDA ₹${n0(A26.carbonEbitda)} cr): iron-ore pellets (6 mtpa), sponge iron (3.05 mtpa, the company calls itself the second-largest coal-based maker), pig iron (1.22 mtpa), billets (2.01 mtpa) and TMT bars, wire rod and structurals (2.07 mtpa). Much of the pellet and sponge output feeds its own furnaces; the rest is sold. **Specialty alloys** (₹${n0(A26.alloyRev)} cr; ₹${n0(A26.alloyEbitda)} cr): ferro chrome and manganese alloys, 0.22 mtpa, largely exported. **CRM** (₹${n0(A26.crmRev)} cr; ₹${n0(A26.crmEbitda)} cr): cold-rolled, galvalume and colour-coated sheet sold as SEL Tiger. **Stainless steel** (₹${n0(A26.ssRev)} cr; ₹${n0(A26.ssEbitda)} cr): billets, bars and wire from the Pithampur plant it bought out of bankruptcy (Mittal Corp). **Aluminium foil** (₹${n0(A26.alRev)} cr; ₹${n0(A26.alEbitda)} cr): ~24,000 tonnes a year, more than 60% exported. Captive power (${CP.captivePowerMw} MW) supplies ~${PW.captiveShareQ1}% of the electricity it uses.` },
    { exhibit: { type: 'table', title: 'FY26 by product line (company Vision 2031 table)', head: ['Line', 'Volume (t)', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'Margin', 'EBITDA / t (₹)', 'Share of EBITDA'], rows: [
      ['Carbon steel (incl. intermediates)', n0(A26.carbonVolT), n0(A26.carbonRev), n0(A26.carbonEbitda), pctOf(A26.carbonEbitda, A26.carbonRev), n0(A26.carbonEbitda * 1e7 / A26.carbonVolT), pctOf(A26.carbonEbitda, A26.ebitdaScreener)],
      ['Specialty alloys', n0(A26.alloyVolT), n0(A26.alloyRev), n0(A26.alloyEbitda), pctOf(A26.alloyEbitda, A26.alloyRev), n0(A26.alloyEbitda * 1e7 / A26.alloyVolT), pctOf(A26.alloyEbitda, A26.ebitdaScreener)],
      ['CRM (cold-rolled, coated)', n0(A26.crmVolT), n0(A26.crmRev), n0(A26.crmEbitda), pctOf(A26.crmEbitda, A26.crmRev), n0(A26.crmEbitda * 1e7 / A26.crmVolT), pctOf(A26.crmEbitda, A26.ebitdaScreener)],
      ['Stainless steel', n0(A26.ssVolT), n0(A26.ssRev), n0(A26.ssEbitda), pctOf(A26.ssEbitda, A26.ssRev), n0(A26.ssEbitda * 1e7 / A26.ssVolT), pctOf(A26.ssEbitda, A26.ebitdaScreener)],
      ['Aluminium foil', n0(A26.alVolT), n0(A26.alRev), n0(A26.alEbitda), pctOf(A26.alEbitda, A26.alRev), n0(A26.alEbitda * 1e7 / A26.alVolT), pctOf(A26.alEbitda, A26.ebitdaScreener)],
      ['Power sales and others (residual)', '–', n0(A26.othRev), n0(A26.othEbitda), '–', '–', '–'],
      { hl: true, cells: ['**Total (operating EBITDA)**', '', `**${n0(A26.consRev)}**`, `**${n0(A26.ebitdaScreener)}**`, `**${pctOf(A26.ebitdaScreener, A26.consRev)}**`, '', '**100%**'] },
    ], source: 'Q1FY27 investor presentation (20-Jul-2026) p.49; residual = reported revenue and operating EBITDA less the five lines (GAM).' } },
    { exhibit: { type: 'table', title: 'Capacity today and after the current programme', head: ['Product', 'Jun-2026', 'Post-expansion', 'Comment'], wide: [3], rows: [
      ['Sponge iron (mtpa)', CP.spongeMtpa, PX.spongeMtpa, '0.5 mtpa due end-Q2/early-Q3 FY27'],
      ['Pig iron / blast furnace (mtpa)', CP.pigIronMtpa, PX.pigIronMtpa, 'Ramsarup blast furnace and sinter commissioned in FY26'],
      ['Billets (mtpa)', CP.billetMtpa, PX.billetMtpa, 'Incl. 0.4 mtpa for the hot strip mill'],
      ['Long products (mtpa)', CP.longProductsMtpa, `${PX.longProductsMtpa} + SBQ ${PX.sbqMtpa} + beams ${PX.pfbMtpa}`, 'SBQ mill (₹900 cr) by Mar-2029'],
      ['Hot strip mill (mtpa)', '–', PX.hsmMtpa, '₹5,400 cr; ₹169 cr spent by Jun-2026'],
      ['CRM / coated (mtpa)', CP.crmMtpa, CP.crmMtpa, 'Phase II commissioned Apr-2026'],
      ['Stainless melt / hot rolled / cold rolled (mtpa)', `${CP.ssBilletMtpa} billet, ${CP.ssFinishedMtpa} finished`, `${PX.ssMeltMtpa} / ${PX.ssHrMtpa} / ${PX.ssCrMtpa}`, '₹1,800 cr expansion targets Mar-2029'],
      ['Aluminium foil / FRP (kt)', CP.alFoilKtpa, `${PX.alFoilKtpa} / ${PX.alFrpKtpa}`, 'Odisha foil plant commissioned Jul-2026; 5 kt battery foil'],
      ['Railway wagons (a year)', '–', n0(PX.wagons), 'Phase I 2,400 from Sep-2026'],
      ['Captive power (MW) / renewables (MW)', `${CP.captivePowerMw} / ${CP.renewableMw}`, `${PX.captivePowerMw} / ${PX.renewableMw}`, 'Captive power cost ₹2.65/kWh vs ₹5-7 grid'],
    ], source: 'Q1FY27 investor presentation pp.25-35; Q4FY26 call (12-May-2026)' } },
    { callout: `**So what:** this is still mostly a carbon-steel and intermediates business (${n1(100 - vaShare26)}% of FY26 EBITDA), selling commodities whose prices it does not set, at the low-cost end of the curve thanks to captive power and location. The value-added lines are growing fast but from a small base: on our numbers they reach ${n1(X.vaShare(2))}% of EBITDA in FY29E. Of our ₹${n0(ebSep)} cr of Sep-28E EBITDA, carbon steel is ₹${n0(segSep.carbon)} cr.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a sponge-iron plant to a 17 mtpa multi-metal group; two equity raises since 2021',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2002-2015', H.founding, 'Built the integrated, power-backed cost base that still drives profit'],
      ['Jun-2021', H.ipo, 'Debt repaid; shares 23.4 cr to 25.5 cr; the window for our multiple starts in Oct-2021, after the IPO months'],
      ['FY22', 'Commodity boom: EBITDA ₹2,601 cr, 25% margin', 'The peak the company has not yet regained'],
      ['Oct-2023', H.mittal, 'Entry into stainless long products; stainless revenue ₹1,322 cr in FY26'],
      ['Jan-2024', H.qip, 'Shares +9.4%; cash for capex; minimum public shareholding met'],
      ['FY23-FY26', H.ramsarup, `Minorities of ₹${n0(C.nci.Mar26)} cr; we deduct them at book`],
      ['May-2026', EV.capex26, 'Adds to the ₹9,580 cr still to be spent'],
      ['Jun-2026', EV.vision, 'Sets expectations far above our forecasts; we do not model FY30-31'],
      ['Apr-Jul 2026', `${EV.crm} ${EV.al} ${EV.ed}`, 'Capacity for FY27 growth; a governance overhang'],
    ], source: 'Q1FY27 presentation; AR FY24 and FY26; IPO and QIP press reports (Jun-2021, Jan-2024)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian steel demand grows 7-8% a year; prices are set by imports and the big integrated mills',
  blocks: [
    { p: `${I.demand} ${I.east} ${I.cost} ${I.imports}` },
    { p: D.competition },
    { callout: '**So what:** demand is not the constraint; price is. Long-product and intermediate prices swing with iron ore, coking coal and Chinese exports, and the large mills are adding capacity too. Shyam\'s edge is cost (power, logistics), which protects its margin in a downturn relative to smaller rivals but does not lift it above the cycle.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Shyam? Volume yes, price no',
  blocks: [
    { verdicts: [
      ['Steel demand growth (infrastructure, housing)', 'Reaches it', 'Volume +26% in FY26, +14% in Q1FY27; the company plans +25% in FY27.', 'Supports our revenue growth; not margins.'],
      ['Safeguard / anti-dumping duties on imports', 'Partly', 'Helps flat products (CRM) and stainless more than rebar and sponge iron.', 'A bull-case lever, not in our base.'],
      ['Stainless use in public infrastructure', 'Reaches it later', 'Government circulars on stainless in coastal bridges (Q1 presentation p.19); Shyam\'s flat capacity comes in FY29.', 'After our forecast window, mostly.'],
      ['EV battery foil, packaging', 'Small', '5 kt battery foil line; 2-3 customers qualified (Q4 call).', 'Immaterial to FY27-29E EBITDA.'],
      ['Eastern-India industrial push', 'Possible', 'Management cites new state policies in West Bengal (Q4 call).', 'Not quantifiable.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q4FY26 and Q1FY27 calls and presentations; GAM' },
    { callout: `**Verdict:** Shyam captures the volume tailwind well and has the cost base to defend margins, but the price of ${n1(100 - vaShare26)}% of its profit is set elsewhere. At ₹${n0(price)} the market is paying for the tailwind and for the value-added plan.` },
  ],
};

module.exports = { business, history, industry, tailwind };
