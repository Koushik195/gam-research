// Torrent Power report, part B: cover, the story in charts, and the merger of the part files (business, history,
// industry, distribution, gas and thermal, growth pipeline, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in TORNTPOWER.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./TORNTPOWER.ctx');
const { F, V, SA, yr, A26, QS, n0, n1, n2, pc1, price, MULT, OWN, OWNRR, FAC, rating, medTp, SP, ST, MO, EL, shares, ebSep, nd, ndEb, reb, CB, SENS, mv, X: MX } = X;
const P2 = require('./TORNTPOWER.part2'), P2B = require('./TORNTPOWER.part2b'), P3 = require('./TORNTPOWER.part3'), P4 = require('./TORNTPOWER.part4'), P4B = require('./TORNTPOWER.part4b'), P5 = require('./TORNTPOWER.part5'), P6 = require('./TORNTPOWER.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const fy = ['FY23', 'FY24', 'FY25', 'FY26'], fy5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const plfHist = { FY22: [44.31, 41.09, 0.10, 76.88] }; // SUGEN, UNOSUGEN, DGEN, AMGEN (AR FY26 five-year table)
const plf = (f, k) => (f === 'FY22' ? plfHist.FY22[['plfSugen', 'plfUno', 'plfDgen', 'plfAmgen'].indexOf(k)] : yr(f)[k]);
const rlng = { FY22: 548, FY23: 3069, FY24: 753, FY25: 1208, FY26: 1641 };
const sepF = a => Math.round((a[1] + a[2]) / 2);
const postRR = SENS[2];

const cover = {
  headline: 'The best-run private discom, carrying a construction bill the price already pays for: SELL',
  lead: `Torrent Power supplies ~43 lakh consumers in Ahmedabad, Surat, Dahej, DNH&DD and three franchise towns with losses of 0.5-3.4% in its licensed areas: India's best distribution business, earning a regulated ~15.5% on equity. Around that core sit 2.7 GW of gas plants that run only when LNG is cheap (19% load factor in Q1FY27), Nabha (1.4 GW of coal, bought in June 2026), 4.6 GWp of renewables under construction, 3 GW of pumped storage and a 1.6 GW coal plant. We see EBITDA rise from ₹5,577 cr (FY26) to ₹${n0(F.ebitda[2])} cr (FY29E), but EPS stays at ₹${n1(F.eps[0])}-${n1(F.eps[2])} as depreciation and interest on ~₹46,000 cr of spending arrive years before Raigad and Anuppur earn. At ₹${n0(price)} the stock trades at ${n1(MX.fwdEvNow)}x FY28E EBITDA, its own median since 2021; ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}} ({{dcf.upside|chg}}).`,
  arguments: [
    { h: 'The core is excellent, and regulated', p: `T&D PBDIT rose from ₹${n0(yr('FY23').tdEb)} cr (FY23) to ₹${n0(A26.tdEb)} cr (FY26) on network capex at a GERC return of up to 15.5% and losses below the regulator's norms (Ahmedabad 3.35% vs 3.74%). Franchises turn state utilities' worst areas into profit: Bhiwandi's AT&C losses fell from 58% to ~9%. But regulated means capped, and Bhiwandi (3,740 MU) runs only to Jan-2027, with renewal still under review.` },
    { h: 'Gas is a swing factor, not a growth engine', p: `Generation PBDIT was ₹${n0(yr('FY23').genEb)} / ${n0(yr('FY24').genEb)} / ${n0(yr('FY25').genEb)} / ${n0(A26.genEb)} cr in FY23-FY26, moved by LNG prices: the gas fleet ran at 19% in Q1FY27 on ~US$20/MMBtu spot cargoes and segment revenue fell 31%. Selling LNG instead of burning it is part of the model every year (₹548-3,069 cr of RLNG sales), so we treat it as recurring, but volatile. Nabha (~₹1,000 cr EBITDA a year from a 25-year PSPCL contract) adds stability.` },
    { h: 'The growth is real, expensive and back-ended', p: `We model ~₹39,000 cr of capex over FY27-29E plus Nabha's ₹6,889 cr, taking net debt to ₹${nd.map(n0).join(' / ')} cr (${ndEb.map(n1).join('x / ')}x EBITDA). Our EPS (₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])}) is below Motilal Oswal (₹${MO.eps.map(n1).join(' / ')}) and Elara (₹${EL.eps.map(n1).join(' / ')}): we carry more debt, less other income and the actual 27% tax-and-minorities rate. Raigad (₹1,680 cr a year of revenue) and Anuppur earn from FY30 onwards.` },
    { h: 'Valuation: the price already assumes the plan works', p: `${MULT.base}x Sep-28E EBITDA (own forward median ${n1(OWN.med)}x since Apr-2021 × the nine Power peers' ${n1(FAC.ev)}% move) less Sep-27E net debt, plus Raigad and Anuppur at cost, gives {{dcf.tp|inr}}. P/E gives ₹${n0(mv('pe').value)}, the DCF ₹${n0(mv('dcf').value)}. The street (median ₹${n0(medTp)}) pays for the pipeline now. If the post-re-rating multiple (${postRR.mult}x since Apr-2024) is the right one, value is ₹${n0(postRR.tp)}: shown, not used (1-Dec rule). Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (regulatory deferrals, one-offs)', v: 'AMBER' },
    { k: 'Governance (family-run, clean record)', v: 'GREEN' },
    { k: 'Earnings momentum (Q1FY27 profit −13%)', v: 'AMBER' },
    { k: 'Balance sheet (net debt/EBITDA to 4-5x)', v: 'AMBER' },
    { k: 'Valuation (vs own history and cash flows)', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gas load factors after the LNG spike; Nabha\'s first full quarter (~₹250 cr EBITDA guided).',
    'Bhiwandi franchise: the agreement expires in Jan-2027; renewal is under MSEDCL review with no automatic extension.',
    'Renewables delivery: ~800 MW guided for H2FY27 after 70 MW in Q1; the FY28 target of 1.4-1.6 GW.',
    'LNG: JERA and BP term cargoes from 2027 and the new-supply wave; management expects US$6-8/MMBtu.',
    'Funding: the borrowing limit to ₹35,000 cr (AGM 2026); any equity raise; UP distribution privatisation (not in our numbers).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const segX = [...fy, ...F.years], segV = (k, kk) => [...fy.map(f => yr(f)[kk]), ...F.seg[k].adjEbitda.map(Math.round)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 10 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Distribution losses FY26: best in class in the licensed cities', unit: 'T&D loss (%)', x: ['Dahej', 'DNH&DD', 'Surat', 'Ahmedabad', 'Agra (franchise)', 'Bhiwandi (franchise)', 'Shil-Mumbra-Kalwa (franchise)'], series: [{ name: 'Loss %', values: ['Dahej', 'DNH&DD', 'Surat', 'Ahmedabad', 'Agra', 'Bhiwandi', 'SMK'].map(c => A26.loss[c]), fmt: 'n2' }], labels: 'all', source: 'AR FY26 MD&A (actual distribution losses; franchise AT&C at takeover: Bhiwandi 58%, Agra 59%, SMK 48%)' },
      { type: 'stacked', title: 'Segment PBDIT: Nabha and renewables drive FY27-29E', unit: 'Segment PBDIT (₹ crore)', x: segX, series: [{ name: 'T&D', values: segV('td', 'tdEb'), fmt: 'num' }, { name: 'Generation (incl. Nabha)', values: segV('gen', 'genEb'), fmt: 'num' }, { name: 'Renewables', values: segV('re', 'reEb'), fmt: 'num' }], labels: 'none', source: 'Annual reports (segment notes); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Gas plant load factors: rarely above 40%', unit: 'PLF (%)', x: [...fy5, 'Q1FY27'], series: [{ name: 'SUGEN', values: [...fy5.map(f => plf(f, 'plfSugen')), QS[1].plfSugen], fmt: 'n1' }, { name: 'UNOSUGEN', values: [...fy5.map(f => plf(f, 'plfUno')), QS[1].plfUno], fmt: 'n1' }, { name: 'DGEN', values: [...fy5.map(f => plf(f, 'plfDgen')), QS[1].plfDgen], fmt: 'n1' }], labels: 'last', min: 0, max: 60, source: 'AR FY24-FY26; Q1FY27 presentation' },
      { type: 'column', title: 'Selling LNG instead of burning it: every year, never the same', unit: 'RLNG trading revenue (₹ crore)', x: fy5, series: [{ name: 'RLNG sales', values: fy5.map(f => rlng[f]), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26 (revenue from trading of RLNG)' },
    ] },
    { pair: [
      { type: 'column', title: `Renewables in service: 2,002 MWp (Mar-26) → ${n0(reb[2].mwp)} MWp (Mar-29E)`, unit: 'Operating RE capacity, year-end (MWp)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'GAM', values: [1236, 1746, 2002, ...reb.map(r => r.mwp)], fmt: 'num' }, { name: 'Guidance', values: [null, null, null, 3202, 4702, 6602], fmt: 'num', grey: true }], labels: 'none', source: 'Annual reports (solar MWp + wind MW); Q1FY27 presentation guidance (1.2 / 1.4-1.6 GW / rest of 4.6 GWp); GAM' },
      { type: 'stacked', title: 'Capex: ₹8,681 cr in FY26 → ~₹13,000-19,000 cr a year', unit: 'Capex (₹ crore)', x: ['FY26', ...F.years], series: [{ name: 'Renewables', values: [6010, ...CB.re], fmt: 'num' }, { name: 'Distribution & other', values: [2671, ...CB.distribution.map((d, i) => d + CB.thermalTransmission[i])], fmt: 'num' }, { name: 'Raigad + Anuppur', values: [0, ...CB.psp.map((p, i) => p + CB.anuppur[i])], fmt: 'num' }, { name: 'Nabha (EV)', values: [0, ...CB.nabha], fmt: 'num', grey: true }], labels: 'none', source: 'AR FY26 segment capex; GAM estimates (capexBuild)' },
    ] },
    { pair: [
      { type: 'column', title: `Net debt: ₹11,609 cr (FY26) → ₹${n0(nd[2])} cr (FY29E)`, unit: 'Net debt (₹ crore)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [9393, 10259, 7565, 11609, ...nd], fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings less cash and investments); GAM model' },
      { type: 'column', title: 'EPS: ours stays flat; the street sees +20-50%', unit: 'EPS (₹)', x: F.years, series: [{ name: 'GAM', values: F.eps.map(e => Math.round(e * 10) / 10), fmt: 'n1' }, { name: 'Motilal Oswal', values: MO.eps, fmt: 'n1' }, { name: 'Elara', values: EL.eps, fmt: 'n1' }], labels: 'all', source: 'GAM; Motilal Oswal (Sep-2026); Elara (3-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; our ${MULT.base}x`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: MX.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: MX.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (ours ${MULT.base}x)` }, { v: OWN.p75, text: `75th ${n1(OWN.p75)}x` }, { v: OWN.p25, text: `25th ${n1(OWN.p25)}x` }], source: 'Screener.in prices and balance sheets; GAM FY27-28E (ex-Nabha)' },
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} (₹ per share)`, unit: '₹ per share', x: ['T&D', 'Generation', 'Renewables', 'Unallocated', 'Net debt (Sep-27E)', 'Raigad + Anuppur at cost', 'Minorities'], series: [{ name: '₹/share', values: [/^Trans/, /^Gen/, /^Renew/, /unallocated/, /net debt/, /pumped/, /minorities/].map(re => Math.round(ps(re))), fmt: 'num' }], labels: 'all', source: `GAM Research. Sep-28E EBITDA ₹${n0(ebSep)} cr × ${MULT.base}x; ${n2(shares)} cr shares.` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2B.distribution, P2B.thermal, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4B.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
