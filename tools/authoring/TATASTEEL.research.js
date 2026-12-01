// Tata Steel report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, India, Europe, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in TATASTEEL.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json.
const X = require('./TATASTEEL.ctx');
const { F, V, A, SA, SQ, bld, n0, n1, price, mv, OWN, MULT, NLMULT, sectorMv, rating, medTp, exSep, indSep, nlSep, fwdEvNow, fwdPe, SP, evRows, ST, Q1, shares, R, euF } = X;
const P2 = require('./TATASTEEL.part2'), P3 = require('./TATASTEEL.part3'), P4 = require('./TATASTEEL.part4'), P5 = require('./TATASTEEL.part5'), P6 = require('./TATASTEEL.part6');
const ps = name => SP.filter(p => p.name.startsWith(name)).reduce((s, p) => s + p.perShare, 0);
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const sa = f => SA.find(a => a.fy === f);

const cover = {
  headline: 'India pays for Europe, and the price already says so: HOLD',
  lead: `Tata Steel is two companies in one: an Indian steelmaker that delivered 22.5 Mt in FY26 at ₹15,213 of EBITDA a tonne (₹${n0(Q1.saEbitdaPerT)} for the standalone business in Q1FY27, a peak-price quarter), and a European business that lost ₹7,612 cr of EBITDA in FY24 and made ₹153 cr in FY26. The Netherlands now faces a regulator that wants its coke plants closed and a going-concern uncertainty in its accounts; the UK rolls bought-in steel until a delayed electric furnace arrives. We value India, Others and the Netherlands on EV/EBITDA (Sep-28E): ${MULT.base}x for India, the stock's own forward median of ${n1(OWN.med)}x moved by the steel peers' ${sectorMv >= 0 ? '+' : '−'}${Math.abs(sectorMv).toFixed(1)}%, and ${NLMULT.base}x for the Netherlands (the street's Europe discount); the UK at the present value of its losses. Less net debt, we get **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The street (median ₹${n0(medTp)}) is higher because it expects ${n0(Math.min(...ST.filter(s => s.ebitda).map(s => s.ebitda.FY28E)) / F.ebitda[1] * 100 - 100)}-${n0(Math.max(...ST.filter(s => s.ebitda).map(s => s.ebitda.FY28E)) / F.ebitda[1] * 100 - 100)}% more FY28E EBITDA. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'India is a good business with a growth pause', p: `India EBITDA was ₹28,700-35,000 cr in FY23-FY26 at ₹14,000-15,700 a tonne, helped by captive iron ore and a strong retail and auto franchise. FY27 adds ~2 Mt (Kalinganagar Phase II for a full year, Ludhiana EAF); after that no big new capacity until NINL's 4.8 MTPA (approved 30-Jul-2026, 48 months). We forecast ${bld.map(r => n1(r.vol)).join(' / ')} Mt at ₹${bld.map(r => n0(r.ept)).join(' / ')} a tonne in FY27-29E.` },
    { h: 'Europe: the regulator, the grid and the cycle decide, not Tata', p: `TSN's Direct Sheet Plant was shut for four months; the Dutch authorities want the coke and gas plants closed by ~2028-29; EBITDA was €4m in Q1FY27. The UK lost ₹2,569 cr in FY26 and hopes for breakeven in H2FY27 behind new import quotas; its £1.25bn EAF waits for a grid connection that is ~12 months late. We model Europe at ₹${euF.map(v => n0(v)).join(' / ')} cr of EBITDA in FY27-29E and value the Netherlands at ${NLMULT.base}x (₹${n0(ps('Tata Steel Netherlands'))} a share).` },
    { h: 'Leverage is fine, but the balance sheet is no longer de-gearing', p: `Net debt ₹84,173 cr at Jun-2026 (2.3x EBITDA; investment grade). Capex rises to ~₹20,000-22,000 cr a year, so free cash flow is ₹${F.fcf.map(v => n0(v)).join(' / ')} cr in FY27-29E on our numbers, most of it paid out as dividends (₹4 a share for FY26). Net debt at Sep-27E is ~${n0(-SP.find(p => p.name.includes("net debt")).value / (V.tp * shares) * 100)}% of our equity value: each 10% on India's EBITDA is ~₹${n0(indSep * 0.1 * MULT.base / shares)} a share.` },
    { h: 'Valuation: fair, with a long left tail', p: `At ₹${n1(price)} the stock is ${n1(fwdEvNow)}x FY28E India-equivalent EBITDA (own forward median ${n1(OWN.med)}x) and ${n1(fwdPe)}x FY28E EPS. ${MULT.base}x India and ${NLMULT.base}x the Netherlands give {{dcf.tp|inr}}; the P/E cross-check gives ₹${n0(mv('pe').value)} and the DCF ₹${n0(mv('dcf').value)}. India back to its FY25 spread with a Dutch coke-plant shock gives {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (exceptional items, TSN going concern)', v: 'AMBER' },
    { k: 'Governance (Tata Sons control, clean disclosure)', v: 'GREEN' },
    { k: 'Earnings momentum (India strong, Europe weak)', v: 'AMBER' },
    { k: 'Competitive position (India strong, Europe none)', v: 'AMBER' },
    { k: 'Valuation (vs own history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): India realisation guided ~₹1,500/t lower than Q1, coking coal ~US$5/t higher; whether the Netherlands DSP is back after its trial from 5-Aug-2026.',
    'Netherlands: an agreed timeline for closing the IJmuiden coke and gas plants, and any binding agreement on the decarbonisation project (up to €2bn of state support under the Sep-2025 letter of intent).',
    'UK: EBITDA breakeven (guided for H2FY27, possibly a quarter late) and a date for the National Grid connection for the Port Talbot EAF.',
    'India trade policy: the anti-dumping probe on hot-rolled imports; the safeguard duty steps down to 11% in Apr-2027.',
    'NINL: merger into Tata Steel by FY27-end; the 4.8 MTPA expansion on its 48-month schedule.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA by region: India carries the group; Europe swings from +₹12,000 cr to −₹7,600 cr', unit: 'EBITDA (₹ crore)', x: [...yrs, ...F.years], series: [{ name: 'India', values: [...yrs.map(f => sa(f).indiaEbitda), ...X.seg('india').adjEbitda].map(Math.round), fmt: 'num' }, { name: 'Europe (NL + UK)', values: [...yrs.map(f => sa(f).europeEbitda), ...euF].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR segment notes FY23-FY26; GAM estimates FY27-29E' },
      { type: 'column', title: 'India EBITDA per tonne: ₹28,900 at the peak, ₹14,000-15,700 since; ₹19,162 in Q1FY27', unit: 'India EBITDA per tonne (₹, company basis)', x: [...yrs, 'Q1FY27', ...F.years], series: [{ name: '₹ per tonne', values: [...yrs.map(f => sa(f).indiaEbitdaPerT), 19162, ...bld.map(r => r.ept)], fmt: 'num' }], labels: 'all', source: 'Press releases (Tata Steel Standalone + NINL); GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Netherlands and UK, quarterly: the UK loss is narrowing; the Netherlands fell to ~zero in Q1FY27', unit: 'EBITDA (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Netherlands', values: SQ.map(q => q.nlEbitda), fmt: 'num' }, { name: 'UK', values: SQ.map(q => q.ukEbitda), fmt: 'num' }], labels: 'all', source: 'Quarterly results presentations' },
      { type: 'column', title: 'India deliveries: 18.3 Mt (FY22) → 25.6 Mt (FY29E); growth pauses after FY27', unit: 'India deliveries (Mt)', x: [...yrs, ...F.years], series: [{ name: 'Mt', values: [...yrs.map(f => sa(f).indiaDelMt), ...bld.map(r => r.vol)], fmt: 'n1' }], labels: 'all', source: 'Press releases; FY27 guidance (at least +2 Mt); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (India-equivalent): ${n1(OWN.med)}x median since Apr-2021, our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA, Europe at the street ratio (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: Math.abs(OWN.med - MULT.base) < 0.3 ? [{ v: MULT.base, text: `Median ${n1(OWN.med)}x ≈ our ${MULT.base}x`, color: '#cf8f1f' }] : [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and accounts; segment notes; GAM estimates for FY27-28E EBITDA' },
      { type: 'column', title: `Net debt: ₹${n0(Math.min(...F.treasury.map(t => -t)) / 1000)},000-${n0(Math.max(...F.treasury.map(t => -t)) / 1000)},000 cr in FY27-29E on our numbers, not much lower`, unit: 'Net debt after investments (₹ crore)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => A.netDebt[A.labels.indexOf(f)]), ...F.treasury.map(t => -t)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`India (${MULT.base}x)`,'Others + unallocated', 'Netherlands', 'UK (losses)', 'Net debt (Sep-27E)', 'Minorities'], series: [{ name: '₹/share', values: [ps('India'), ps('Others') + ps('Less: operating'), ps('Tata Steel Netherlands'), ps('Tata Steel UK'), ps('Less: net debt'), ps('Less: minorities')].map(v => Math.round(v)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker.split(' (')[0]), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and articles as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.europe, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
