// Adani Enterprises report, part 3: one chapter per important business (airports, ANIL, mining services + IRM, the rest).
const X = require('./ADANIENT.ctx');
const { C, F, n0, n1, pc, seg, SQ, QL, SA, E, MULT, VAL, AS, K, aptTxnMult, aahlPost, sotpAt } = X;
const yrs = ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'];
const hist = (k, f) => ['FY24', 'FY25', 'FY26'].map(y => X.yr(y)[k + f]);
const fcR = k => seg(k).revenue.map(Math.round), fcE = k => seg(k).adjEbitda.map(Math.round);
const why = k => AS.segments.find(s => s.key === k);
const mg = k => SQ.map(q => (q[k + 'Rev'] && q[k + 'Ebitda'] != null ? Math.round(q[k + 'Ebitda'] / q[k + 'Rev'] * 1000) / 10 : null));

const airports = {
  id: 'airports', nav: 'Airports', kicker: 'Segment: airports (AAHL)', title: `Airports: EBITDA ₹5,394 cr in FY26, ~₹${n0(Math.round(seg('apt').adjEbitda[2] / 100) * 100)} cr by FY29E as Navi Mumbai fills`,
  blocks: [
    { p: `AAHL runs eight airports with ~23% of India's passengers: Mumbai (74%, AAI 26%), Navi Mumbai (74% through Mumbai, CIDCO 26%; commercial flights from 25-Dec-2025, international from 15-Jul-2026, 20 mn passengers a year in phase 1) and six airports leased from AAI in 2020-21 (Ahmedabad, Lucknow, Jaipur, Guwahati, Thiruvananthapuram, Mangaluru). FY26 revenue rose 32% to ₹13,215 cr and EBITDA 55% to ₹5,394 cr on tariff resets and non-aero growth (aero +26%, non-aero +31%). In Q1FY27 total income was ₹3,763 cr (+39%) and EBITDA ₹1,633 cr (+49%) with passengers only +3% (24.2 mn): non-aero +53% (duty free, F&B and lounges, retail, ground handling brought in-house), aero yield ₹520 per passenger (+12%).` },
    { pair: [
      { type: 'column', title: 'Airport revenue and EBITDA: FY29E EBITDA ~2x FY26', unit: '₹ crore', x: yrs, series: [{ name: 'Revenue', values: [...hist('apt', 'Rev'), ...fcR('apt')], fmt: 'num' }, { name: 'EBITDA', values: [...hist('apt', 'Ebitda'), ...fcE('apt')], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 47 (FY25-26 revenue), presentations (FY24 total income, EBITDA); GAM estimates' },
      { type: 'line', title: 'Quarterly airport EBITDA margin: 31% to 43% in two years', unit: 'EBITDA ÷ total income (%)', x: QL, series: [{ name: 'Airports', values: mg('apt'), fmt: 'pct' }], labels: 'all', min: 20, max: 50, source: 'Quarterly presentations' },
    ] },
    { p: `**Our forecast:** ${why('apt')._why} ${why('apt')._marginWhy} Risks: AERA tariff orders for the next control periods, Navi Mumbai taking traffic from Mumbai (both are ours, but Navi Mumbai's costs are new), and airline capacity (IndiGo and Air India order books are large; West Asia disruptions hit FY26).` },
    { callout: `**The Sep-2026 airport round:** Alpha Wave, Premji Invest, Temasek and BlackRock funds agreed to put ₹9,825 cr into AAHL for ~5.54% (pre-money ~US$18 bn; post-money ~₹${n0(aahlPost)} cr by our arithmetic). That values the airports at ~${n1(aptTxnMult)}x our Sep-28E EBITDA (₹${n0(E.apt)} cr) after adding airport debt: well above the ${MULT.apt.base}x the listed transport set gives, well below Motilal Oswal's 35x. We use the peer multiple and show the round as a sensitivity (SOTP ₹${n0(sotpAt({ apt: aptTxnMult }))} a share).` },
  ],
};

const anil = {
  id: 'anil', nav: 'New energy (ANIL)', kicker: 'Segment: new energy ecosystem (ANIL)', title: 'ANIL: volume up, margin down; integration helps under ALMM-II but prices are falling',
  blocks: [
    { p: `Adani New Industries makes solar ingots and wafers (2 GW), cells (4 GW) and modules (5.7 GW after a 1.7 GW line in Jun-2026, going to 10 GW), and wind turbines (2.25 GW; 5.2 MW models). FY26: module sales 4.9 GW (+15%; above rated capacity through tolling), 231 turbine sets (+41%), revenue ₹15,399 cr, EBITDA ₹4,532 cr (−5%; solar ~₹3,700 cr, wind ~₹760 cr). US tariffs closed exports, so all modules now go to Indian buyers at a "slight margin compression". Q1FY27: modules 1,340 MW (−1%), turbines 64 sets (+83%), EBITDA ₹972 cr (−20%, incl. an ₹89 cr one-off duty).` },
    { pair: [
      { type: 'column', title: 'ANIL revenue and EBITDA', unit: '₹ crore', x: yrs, series: [{ name: 'Revenue', values: [...hist('anil', 'Rev'), ...fcR('anil')], fmt: 'num' }, { name: 'EBITDA', values: [...hist('anil', 'Ebitda'), ...fcE('anil')], fmt: 'num' }], labels: 'all', source: 'AR FY26, presentations; GAM estimates' },
      { type: 'line', title: 'ANIL quarterly EBITDA margin: from 36% to 25%', unit: 'EBITDA ÷ total income (%)', x: QL, series: [{ name: 'ANIL', values: mg('anil'), fmt: 'pct' }], labels: 'all', min: 15, max: 40, source: 'Quarterly presentations' },
    ] },
    { callout: `**Our forecast:** ${why('anil')._why} ${why('anil')._marginWhy} The green-hydrogen plan (electrolysers, 5 MW pilot) has no final investment decision; we give it no value beyond the capital already in the business. Listed solar and wind equipment makers trade ${Math.abs(Math.round(VAL.D.anil.move))}% below their own (short) multiple history: we value ANIL at ${MULT.anil.base}x Sep-28E EBITDA of ₹${n0(E.anil)} cr.` },
  ],
};

const mining = {
  id: 'mining', nav: 'Mining services & IRM', kicker: 'Segments: mining services and coal trading', title: 'Coal pays for the incubator: mining services grow ~20% a year, coal trading shrinks',
  blocks: [
    { p: `**Mining services (MDO):** AEL develops and operates coal (and one iron-ore) mines for state power companies and others under long-term contracts, paid per tonne. 18 contracts with 145.4 MMTPA peak capacity; 8 operating with 93.1 MMTPA peak (Dhirauli added in Q1FY27). Dispatch 49.4 MMT in FY26 (+14%), revenue ₹4,446 cr, EBITDA ₹1,986 cr (+18%, 44.7% margin). Q1FY27: 11.8 MMT (−2%), EBITDA ₹421 cr (−13%) on diesel costs. Management guides close to +20% volume in FY27.` },
    { p: `**Integrated resources management (IRM):** imported-coal sourcing, shipping and delivery to Indian power and industrial users. Volume fell from 88.1 MMT (FY23) to 44.6 MMT (FY26) and 8.3 MMT in Q1FY27 (−35%) as India mines more of its own coal; EBITDA ₹5,173 cr (FY24), ₹3,585 cr (FY25), ₹2,767 cr (FY26). Q1FY27 EBITDA rose 48% to ₹894 cr only because seaborne coal prices jumped with the West Asia war.` },
    { pair: [
      { type: 'column', title: 'Mining services EBITDA: compounding', unit: '₹ crore', x: yrs, series: [{ name: 'EBITDA', values: [...hist('ms', 'Ebitda'), ...fcE('ms')], fmt: 'num' }], labels: 'all', source: 'Presentations; GAM estimates' },
      { type: 'column', title: 'IRM EBITDA: a shrinking cash cow', unit: '₹ crore', x: yrs, series: [{ name: 'EBITDA', values: [...hist('irm', 'Ebitda'), ...fcE('irm')], fmt: 'num' }], labels: 'all', source: 'Presentations; GAM estimates' },
    ] },
    { callout: `**Our forecast and value:** mining services revenue +${why('ms').growth.join('% / +')}% with margins of ${why('ms').marginPct.join('% / ')}% (Q1FY27 fell to 35.9% on diesel costs; FY26 was 44.7%). IRM revenue ${why('irm').growth.map(pc).join(' / ')} with margins of ${why('irm').marginPct.join('% / ')}%. No listed MDO operator or coal trader exists in India, so both take Motilal Oswal's 12x (the only disclosed broker multiple); the coal-mining set (Coal India, NMDC) trades at ~${VAL.D.min.mult.base}x forward EBITDA, which we use for IRM in the bear case.` },
  ],
};

const others = {
  id: 'others', nav: 'Copper, roads & the rest', kicker: 'Segments: copper, roads, data centres and the rest', title: 'Copper and the Ganga Expressway start earning; Carmichael, PVC and Jaiprakash are still capital, not profit',
  blocks: [
    { exhibit: { type: 'table', title: 'The other businesses', head: ['Business', 'Status at 30-Sep-2026', 'FY26 / Q1FY27', 'How we value it'], wide: [1, 3], rows: [
      ['Copper (Kutch Copper)', '500 KTPA smelter at Mundra; ~52% utilisation in Q1FY27 (64.7 KT sold); phase 2 to 1 MTPA planned', 'FY26 revenue ₹15,284 cr, EBIT −₹403 cr; Q1FY27 EBITDA ₹749 cr', `${MULT.cu.base}x Sep-28E EBITDA (₹${n0(E.cu)} cr), non-ferrous peers`],
      ['Roads (ARTL)', '14 of 21 projects operational; Ganga Expressway (BOT, 27 years) toll from 15-May-2026; new TOT on NH-59', 'FY26 revenue ₹6,347 cr, EBIT ₹679 cr', `${MULT.road.base}x Sep-28E EBITDA (₹${n0(E.road)} cr), transport set`],
      ['Data centres (AdaniConneX, 50% JV)', '65.4 MW live, 960+ MW contracted (Hyderabad 358 MW, Vizag 400 MW, Google AI campus)', 'Equity-accounted; AEL share of net assets ₹5,964 cr (Mar-26)', 'At invested value (book)'],
      ['Commercial mining', 'Carmichael (Australia, 15 MMTPA peak; 11.4 MMT in FY26) and Indian commercial coal blocks', 'FY26 revenue ₹5,642 cr, EBIT −₹2,080 cr (floods, ~₹600 cr FX mark-to-market)', 'At book (segment assets), bear 0.5x'],
      ['PVC (Mundra Petrochem)', '2 MTPA coal-to-PVC complex under construction; debt ₹8,692 cr (Jun-26); ~₹9,000 cr of capex in FY27', 'No revenue', 'At book, plus FY27E capex at cost'],
      ['Jaiprakash Associates', 'Cement, real estate and hotels; resolution plan ₹14,535 cr approved 17-Mar-2026; ₹6,000 cr paid May-2026', 'Not yet disclosed', 'At cost, less the ₹7,526 cr still to pay'],
      ['Defence, water, media, others', 'Air Works and FSTC acquisitions (defence), HAM water projects, NDTV through AMG Media', 'In "Others" (FY26 revenue ₹14,290 cr)', 'At book (segment assets)'],
    ], source: 'AR FY26 note 47; Q4FY26 and Q1FY27 presentations; company announcements' } },
    { pair: [
      { type: 'column', title: 'Copper: revenue triples in FY27E; EBITDA ~₹2,500 cr a year', unit: '₹ crore', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Revenue', values: [2291, 15284, ...fcR('cu')], fmt: 'num' }, { name: 'EBITDA', values: [null, null, ...fcE('cu')], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 47; GAM estimates (FY25-26 EBITDA not disclosed)' },
      { type: 'column', title: 'Roads: toll income lifts EBITDA', unit: '₹ crore', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Revenue', values: [9694, 6347, ...fcR('road')], fmt: 'num' }, { name: 'EBITDA', values: [null, null, ...fcE('road')], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 47; GAM estimates (FY25-26 EBITDA not disclosed)' },
    ] },
    { callout: `**Why at book:** these businesses earn little or lose money today, so a multiple of EBITDA would value them near zero, as Motilal Oswal implicitly does. We value them at the capital in them (segment assets ₹${n0(K.CM_ASSETS + K.OTH_ASSETS)} cr, Mar-26; PVC capex in FY27E at cost; Jaiprakash at cost), which is generous for Carmichael and kind to a PVC plant that has not been commissioned; the bear case halves the book value. Copper: ${why('cu')._marginWhy}` },
  ],
};

module.exports = { airports, anil, mining, others };
