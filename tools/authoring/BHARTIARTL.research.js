// Bharti Airtel report, part B: cover, the story in charts, and the merge of part2-7. Shared inputs in BHARTIARTL.ctx.js
// (model, valuation derivations, street); forecast and valuation figures are live tokens or model values.
const X = require('./BHARTIARTL.ctx');
const { F, V, SA, SQ, QL, n0, n1, pc, price, shares, seg, sep, E, EI, MULT, MOVE, STAKES, NDS, NXT, rating, medTp, streetMult, dcfTp, groupEv, OWN, GM, impliedIndia, VAL, ST, CORE, A26, Q1 } = X;
const P2 = require('./BHARTIARTL.part2'), P3 = require('./BHARTIARTL.part3'), P4 = require('./BHARTIARTL.part4'), P5 = require('./BHARTIARTL.part5'), P6 = require('./BHARTIARTL.part6'), P7 = require('./BHARTIARTL.part7');
const FYE = ['FY26', 'FY27E', 'FY28E', 'FY29E'];
const segE = (k, hk) => [A26[hk], ...seg(k).adjEbitda.map(Math.round)];
const ps = v => Math.round(v / shares);

const cover = {
  headline: 'The best operator in India, priced for a tariff increase that has not come yet',
  lead: `Bharti Airtel is India's highest-ARPU mobile operator (₹264 a month in Q1FY27, Jio ₹216), with a fast-growing home broadband and enterprise arm at home and 79% of Airtel Africa, 51% of Indus Towers and 70% of Bharti Hexacom alongside. Q1FY27 revenue rose 18% to ₹58,539 cr and EBITDA 19% to ₹33,599 cr, without a tariff increase since July 2024. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, close to the street, assuming a ~10% tariff rise early in FY28. The street values Bharti on a **sum of the parts** and so do we, but on the house rule: the India business on **${MULT.base}x Sep-28E EV/EBITDA**, Bharti's own forward median since Apr-2021 (${n1(CORE.med)}x with Indus stripped out) less the ${Math.abs(n1(MOVE))}% de-rating of listed telecom peers, the three listed subsidiaries at market value less 20%, less India net debt including spectrum and AGR dues: **{{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. **Flag:** that history blends India with Airtel Africa (which we cannot strip out and which the market prices lower), so it biases the multiple down; brokers value India alone at ~12x. At their 12x less the same de-rating (${VAL.STREET_MULT.base}x) we would be at ₹${n0(X.sotpAt({ m: VAL.STREET_MULT.base }))} (HOLD); at the street's multiples ₹${n0(streetMult)}; the street's median target is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'India mobile: growth without a price rise, for now', p: `Mobile revenue +9.2% in Q1FY27 on ARPU ₹264 (+5.5%), 3.3 mn net adds and a record 1 mn postpaid adds. Management says the industry's "pricing architecture" needs repair but will not lead alone; Jio has locked Prime members' prices until Sep-2027. We assume no headline increase in FY27 and ~10% early in FY28: Sep-28E India EBITDA (ex Indus and Hexacom) ₹${n0(EI)} cr.` },
    { h: `The listed subsidiaries are ~${Math.round(X.STK * 0.8 / shares / V.tp * 100)}% of the target`, p: `Airtel Africa (79.1% after the ICIL share swap, Airtel Money heading for a London listing), Indus Towers (51.3%) and Bharti Hexacom (70%) are worth ₹${n0(ps(X.STK))} a share at the 30-Sep prices, ₹${n0(ps(X.STK * 0.8))} after our 20% holding discount (the street uses 10-25%).` },
    { h: 'Government dues are debt', p: `India net debt of ₹${n0(X.ND.exSubsJun26)} cr at Jun-26 (ex Indus and Hexacom) includes ₹88,713 cr of spectrum and AGR instalments; AGR payments restarted in Mar-2026. A further ₹34,704 cr AGR provision for merged businesses sits outside net debt (−₹${ps(X.ND.agrSubJudice)} a share if it were paid). We roll net debt to ₹${n0(NDS)} cr at Sep-27E after two dividends.` },
    { h: 'What you pay', p: `At ₹${n0(price)} the market pays ~${n1(impliedIndia)}x Sep-28E EBITDA for the India business once the stakes are taken out, above our ${MULT.base}x but below the brokers' 12x, and ${n1(price / sep(F.eps))}x Sep-28E EPS. Our DCF gives ₹${n0(dcfTp)}, the group's own EV/EBITDA history ₹${n0(groupEv)}: the rule-based target sits at the low end because Bharti's own history includes years when the market paid less for the whole group. We would buy below ₹${n0(X.buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'GREEN' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'A mobile tariff increase: the street expects ~10-15% between H2FY27 and early CY27; Jio\'s Prime price lock runs to Sep-2027.',
    'Jio Platforms IPO (SEBI approval 28-Aug-2026): its price will re-mark the India telecom multiple.',
    'Airtel Money\'s London listing (intention to float 23-Sep-2026): a market value for Africa\'s fintech arm.',
    'Q2FY27 results (due by mid-November 2026): homes net adds after the FWA reset; Africa constant-currency growth.',
    'AGR: any reassessment for Airtel after Vodafone Idea\'s relief; Nxtra deal closing.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'EBITDA by segment: India mobile is two-thirds of the India business', unit: 'Company-definition EBITDA (₹ crore)', x: FYE, series: [{ name: 'India mobile', values: segE('mob', 'mobEbitda'), fmt: 'num' }, { name: 'Homes + DTV + Business', values: FYE.map((_, i) => i ? Math.round(seg('home').adjEbitda[i - 1] + seg('dth').adjEbitda[i - 1] + seg('ab').adjEbitda[i - 1]) : A26.homeEbitda + A26.dthEbitda + A26.abEbitda), fmt: 'num' }, { name: 'Indus (net of eliminations)', values: FYE.map((_, i) => i ? Math.round(seg('pas').adjEbitda[i - 1] + seg('elim').adjEbitda[i - 1]) : A26.pasEbitda + A26.elimEbitda), fmt: 'num' }, { name: 'Africa', values: segE('afr', 'afrEbitda'), fmt: 'num', color: '#8a8f98' }], minLabel: 9000, source: 'Q1FY27 KPI workbook; GAM estimates' },
      { type: 'line', title: 'Mobile ARPU ₹211 to ₹264 in two years: the Jul-2024 increase, then mix', unit: '₹ per user per month', x: QL, series: [{ name: 'ARPU', values: SQ.map(q => q.arpu), fmt: 'num' }], labels: 'all', min: 180, max: 280, source: 'Quarterly KPI workbooks' },
    ] },
    { pair: [
      { type: 'column', title: 'Homes: subscribers up, ARPU down as FWA scaled', unit: 'Homes customers (mn)', x: QL.slice(-5), series: [{ name: 'Customers (mn)', values: SQ.slice(-5).map(q => q.homeSubs), fmt: 'n1' }], labels: 'all', source: 'Quarterly KPI workbooks; ARPU ₹537 (Q1FY26) to ₹523 (Q1FY27)' },
      { type: 'line', title: 'Africa in rupees: revenue +45% YoY in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Africa revenue', values: SQ.map(q => q.afrRev), fmt: 'num' }, { name: 'Africa EBITDA', values: SQ.map(q => q.afrEbitda), fmt: 'num' }], labels: 'last', source: 'Quarterly KPI workbooks (Q1-Q2FY25 re-cast)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'India multiple: ours vs the street\'s (EV/EBITDA)', unit: 'x', x: [...VAL.STREET_INDIA.map(s => s[0].split(' (')[0]), 'GAM (base)'], series: [{ name: 'Multiple', values: [...VAL.STREET_INDIA.map(s => s[1]), MULT.base], fmt: 'x' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes of 5-6 Aug-2026; Axis = blended mobile/homes/DTV/enterprise multiples; GAM = own forward median since Apr-2021 (Indus stripped) x (1 − 7.8% sector move)' },
      { type: 'column', title: 'Where the target comes from (₹ per share)', unit: '₹ per share', x: ['India (ex Hexacom)', 'Airtel Africa', 'Indus Towers', 'Hexacom', 'Net debt & Nxtra minority'], series: [{ name: '₹/share', values: [ps(EI * MULT.base), ps(STAKES.afr.net), ps(STAKES.indus.net), ps(STAKES.hexa.net), -ps(NDS + NXT)], fmt: 'num' }], labels: 'all', source: 'GAM Research SOTP' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports, 5-7 Aug-2026 (median ₹${n0(medTp)}), GAM Research` },
      { type: 'line', title: 'Group forward EV/EBITDA: 8.3x now, median 8.4x since Apr-2021', unit: 'EV ÷ next full-year EBITDA (x)', x: OWN.series.map(s => s[0]), series: [{ name: 'Forward EV/EBITDA', values: OWN.series.map(s => Math.round(s[1] * 10) / 10), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(OWN.med * 10) / 10, text: `Median: ${n1(OWN.med)}x` }], source: 'Screener.in prices and balance sheets (minorities at book); GAM forecasts for FY27-28E' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.mobile, P3.homes, P3.b2b, P3.indus, P3.africa, P4.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.derivation, P6.risks, p.statements, P7.glossary],
  statementNotes: P7.statementNotes,
};
