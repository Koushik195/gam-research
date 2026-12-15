// Adani Energy Solutions report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, segments, growth, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in ADANIENSOL.ctx.js / ctx2.js; forecast and valuation
// figures are live tokens ({{...}}) or read from the model, so they follow assumptions.json.
const X = require('./ADANIENSOL.ctx');
const { F, V, SA, QS, Q1, n0, n1, price, OWN, OWNPOST, MULT, EMULT, sectorMv, rating, medTp, fwdEvNow, SP, evRows, ST, shares, segE, segR, CORE, coreE, sep, coreSep, espSep } = X;
const P2 = require('./ADANIENSOL.part2'), P3 = require('./ADANIENSOL.part3'), P4 = require('./ADANIENSOL.part4'), P5 = require('./ADANIENSOL.part5'), P6 = require('./ADANIENSOL.part6');
const ps = re => SP.find(p => re.test(p.name))?.perShare || 0;
const nd = F.treasury.map(t => Math.round(-t - X.QIP));
const yr = f => SA.find(a => a.fy === f), A25 = yr('FY25'), A26 = yr('FY26');
const SEGS = [['trans', 'Transmission', 'transEbitda'], ['dist', 'Distribution', 'distEbitda'], ['sm', 'Smart metering', 'smEbitda'], ['esp', 'ESP / trading', 'espEbitda'], ['oth', 'Others', 'othEbitda']];
const lev29 = nd[2] / (F.ebitda[2] + F.otherIncome[2]), lev26 = X.netDebt26 / X.C.fy26.totalEbitda;
const coreMult = MULT.base, upTxt = `${V.upside >= 0 ? '+' : '−'}${Math.abs(V.upside).toFixed(1)}%`;

const cover = {
  headline: `A contracted grid business worth owning, at a price that already counts most of the next three years: ${rating}`,
  lead: `Adani Energy Solutions owns 20,023 ckm of operating transmission lines on 25-35-year fixed or regulated tariffs, the Mumbai distribution licence and 24.6 mn smart-meter contracts, and is building ₹71,779 cr more lines that carry ₹9,510 cr a year of locked-in tariffs. We forecast operating EBITDA of ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E (₹${n0(X.A.ebitda[X.A.labels.indexOf('FY26')])} cr in FY26), with transmission nearly doubling. The catch: the growth is borrowed (net debt heading to ~${lev29.toFixed(1)}x EBITDA by FY29E before any further equity), and Q1FY27's jump leaned on a trading book that earned ₹590 cr in one hot quarter. ${coreMult}x Sep-28E EBITDA for the core businesses (the stock's own forward median since Apr-2021 of ${n1(OWN.med)}x × the Power peers' ${X.pc2(sectorMv)} five-year move) and ${EMULT.base}x for trading give {{dcf.tp|inr}} ({{dcf.upside|chg}}), just below our BUY line; the street median is ₹${n0(medTp)}.`,
  arguments: [
    { h: 'The core is a long-dated annuity, and it is growing', p: `Transmission tariffs (₹5,214 cr in FY26, 91% EBITDA margin) rise with ~₹1,600 cr of run-rate from FY26 commissioning (incl. the Mumbai HVDC link) and ₹21,000-22,000 cr of FY27 capitalisation; the two HVDC links (₹5,949 cr a year of tariffs) follow in FY29-FY30. Mumbai earns 15.5% on regulated equity; its regulated asset base was ₹10,521 cr at Mar-26 (+10% in FY26). We model transmission EBITDA of ₹${n0(segE('trans')[0])} / ${n0(segE('trans')[1])} / ${n0(segE('trans')[2])} cr in FY27-29E vs ₹${n0(A26.transEbitda)} cr in FY26.` },
    { h: 'Q1FY27 was flattered by trading; we normalise it', p: `The new Energy Solutions Platform earned ₹${n0(Q1.espEbitda)} cr of EBITDA in Q1FY27 (₹${n0(QS[0].espEbitda)} cr a year earlier), selling ~4 GW of mostly group-sourced renewable power at a ~₹1.7/unit spread, largely on exchanges during a delayed monsoon. Management itself expects variability. We forecast ₹${n0(segE('esp')[0])} cr in FY27E and ₹${n0(segE('esp')[1])} cr in FY28E and value it like a trader (${EMULT.base}x), not like a grid (${coreMult}x).` },
    { h: 'Growth is debt-funded; equity may be needed again', p: `Capex of ₹21,000-25,000 cr a year against ~₹11,000 cr of operating cash: on our numbers net debt goes from ₹${n0(Math.round(X.netDebt26))} cr (Mar-26, Screener basis) to ~₹${n0(Math.round(nd[2] / 1000) * 1000)} cr by FY29E after the ₹3,500 cr Jul-2026 QIP: ~${lev29.toFixed(1)}x EBITDA incl. other income (${lev26.toFixed(1)}x at Mar-26 on the same basis, 4.5x on the company's), against management's 4.5-4.7x. Interest absorbs much of the EBITDA growth: our EPS is ₹${F.eps.map(e => e.toFixed(1)).join(' / ')} in FY27-29E.` },
    { h: 'Valuation: fair, not cheap', p: `${coreMult}x is the stock's own forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x) × the Power peers' ${X.pc2(sectorMv)} move; ₹${n0(V.tp)} is ${upTxt} from ₹${n0(price)}: ${rating} on our rule (BUY at +15%). The rating hangs on the window: since the Jan-2023 short-seller report the median is ${n1(OWNPOST.med)}x (₹${n0(X.SENS[1].tp)}); Jefferies' 22x on our EBITDA gives ₹${n0(X.EXTRA[0].tp)}. Bull {{scen.bull.tp|inr}} rests on 2021-22 bubble multiples; bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (SCA revenue, trading earnings)', v: 'AMBER' },
    { k: 'Governance (group cases, related-party supply, audit trail)', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Balance sheet (4.5x net debt/EBITDA, rising)', v: 'AMBER' },
    { k: 'Valuation (vs own post-2023 history)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the ESP holds near Q1\'s ₹590 cr in the monsoon quarter.',
    'Regulator\'s tariff order for the Mumbai HVDC link (~₹1,300 cr a year); FY27 capitalisation of ₹21,000-22,000 cr.',
    'New transmission awards (₹80,000 cr-1 lakh cr a year bid; target share 25-30%) and smart-meter tenders (100-120 mn meters left).',
    'CCI approval and closing of IntelliSmart (₹3,050 cr, 22.3 mn meters): pending at 30-Sep-2026.',
    'Funding: leverage vs the 4.5-4.7x ceiling; further equity under the ₹10,000 cr enabling approval (₹3,500 cr used).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'EBITDA by segment: transmission does the heavy lifting', unit: 'Segment EBITDA before other income (₹ crore)', x: ['FY25', 'FY26', ...F.years], series: SEGS.map(([k, name, f]) => ({ name, values: [A25[f], A26[f], ...segE(k).map(Math.round)], fmt: 'num', ...(k === 'oth' ? { grey: true } : {}) })), labels: 'none', source: 'Q4FY26 presentation; GAM estimates' },
      { type: 'column', title: 'Transmission tariff revenue vs SCA construction revenue', unit: '₹ crore', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Tariff (operating) revenue', values: [A25.transOpRev, A26.transOpRev, ...X.AS.segBuild.trans.opRev], fmt: 'num' }, { name: 'SCA construction revenue', values: [A25.transScaRev, A26.transScaRev, ...X.AS.segBuild.trans.scaRev], fmt: 'num' }], labels: 'none', source: 'Q4FY26 presentation; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Q1FY27 vs Q1FY26: ESP from ₹17 cr to ₹590 cr', unit: 'Segment EBITDA (₹ crore)', x: SEGS.map(s => s[1]), series: [{ name: 'Q1FY26', values: SEGS.map(s => QS[0][s[2]]), fmt: 'num' }, { name: 'Q1FY27', values: SEGS.map(s => Q1[s[2]]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 results presentation' },
      { type: 'column', title: 'Net debt: rising with the build-out', unit: 'Net debt (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [2024, 2025, 2026].map(y => Math.round(X.bsBy[y].debt - X.bsBy[y].cash - X.bsBy[y].inv)).concat(nd), fmt: 'num' }], labels: 'all', source: 'Screener basis (borrowings less cash and investments); FY27-29E GAM, after the ₹3,500 cr QIP' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: median ${n1(OWN.med)}x since Apr-2021, ${n1(X.OWNPOST.med)}x since Apr-2023`, unit: 'EV ÷ next year\'s operating EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }], source: 'Screener.in prices and balance sheets; GAM FY27-28E. 30-80x before the Jan-2023 short-seller report.' },
      { type: 'column', title: 'Capex: ₹4,700 cr (FY23) to ~₹22,000 cr guided', unit: 'Capex (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Capex', values: [4191, 4702, 5430, 9378, 14432, ...X.AS.capexGuided], fmt: 'num' }], labels: 'all', source: 'Screener.in (fixed assets purchased); company guidance (FY27-28); GAM FY29E' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: SP.map(p => p.name.replace(/ \(.*\)/, '')), series: [{ name: '₹/share', values: SP.map(p => Math.round(p.perShare * 10) / 10), fmt: 'n1' }], labels: 'all', source: `GAM Research. Core Sep-28E EBITDA ₹${n0(coreSep)} cr × ${coreMult}x; ESP ₹${n0(espSep)} cr × ${EMULT.base}x; ${n1(shares)} cr shares.` },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press coverage as cited in the Street chapter (latest note per broker to 30-Sep-2026)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.growth, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
