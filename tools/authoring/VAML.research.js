// VAML report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in VAML.ctx.js; forecast and
// valuation figures are live tokens where the engine has them.
const X = require('./VAML.ctx');
const { F, V, SA, SQ, QL, n0, n1, n2, pc, pc1, price, MULT, OWN, now, rating, medTp, ST, own, seg, tpAt, Q1, sectorMv, usdT, ownSep, impliedNow, buys, sells, medMult } = X;
const P2 = require('./VAML.part2'), P3 = require('./VAML.part3'), P4 = require('./VAML.part4'), P5 = require('./VAML.part5'), P6 = require('./VAML.part6');
const yrs = SA.map(a => a.fy);
const thin = own.filter((_, i) => i % 3 === 0 || i === own.length - 1);

const cover = {
  headline: 'India\'s biggest aluminium smelter, fairly priced for a peak year: HOLD',
  lead: `Vedanta Aluminium Metal (VAML), demerged from Vedanta and listed on 15-Jun-2026, is India's largest aluminium producer, nearly twice Hindalco's size (2.46 Mt in FY26 against 1.35 Mt; ~2.9 Mtpa once BALCO's new potline is full), and owns a 5 Mtpa alumina refinery. The Iran war lifted LME to US$3,571/t in Q1FY27 and VAML earned a record ₹10,499 cr of EBITDA in the quarter (US$1,804/t of metal). We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, close to the street. The street values VAML on **FY28E EV/EBITDA at 6-7.5x**; the house rule gives **${MULT.base}x** (VAML's own forward median since listing, ${n2(OWN.med)}x, cut by the non-ferrous peers' ${pc1(sectorMv)} move over the same window), on Sep-28E EBITDA with BALCO at 51%, less net debt: **{{dcf.tp|inr}} ({{dcf.upside|chg}}). We initiate with ${rating}.** Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A good, nearly built asset base', p: `Lanjigarh at 5 Mtpa, BALCO's 435 kt potline (24 kt in Q1, ~265 kt in FY27, full in FY28) and three captive mines due in FY27 make VAML one of the most integrated smelters outside the Gulf and China. ₹20.1K cr of the ₹27.2K cr project plan is spent; capex falls to ~₹5-7K cr a year. Management promises a further US$175-200/t cost cut within 3-4 quarters; we bank about half.` },
    { h: 'But FY27 is a windfall year', p: `EBITDA per tonne went from US$318 (FY23) to US$1,175 (FY26) and US$1,756 (Q1FY27). LME was US$3,160 on 30-Sep and the Gulf smelters are restarting. We model US$${n0(usdT[0])} / ${n0(usdT[1])} / ${n0(usdT[2])} per tonne in FY27-29E (LME US$3,280 / 3,000 / 3,000): earnings flat after FY27 despite 7% more metal.` },
    { h: 'The price already looks through the peak', p: `On ${X.ASOF_TXT} the stock was ${n2(now.m)}x our FY28E EV/EBITDA (owners' basis), below its own ${n2(OWN.med)}x median since listing, and ${n1(price / F.eps[1])}x FY28E EPS, with a ~5% dividend yield. Our ${MULT.base}x on Sep-28E is not a bearish multiple: the market was paying ${n2(impliedNow)}x on the same basis.` },
    { h: 'Why we are below the street', p: `The street is almost all BUY (${buys} of ${ST.length}; one SELL) with a median target of ₹${n0(medTp)}. The gap is the multiple, not earnings: at the street's median ${medMult}x our numbers give ₹${n0(tpAt(medMult))}. VAML has no history to justify 7x, metal peers trade below their own medians, and part of the cash goes to Vedanta Resources (3% brand fee, high payout).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the 270 kt hedged at US$2,830/t, the planned power-plant shutdowns and LME ~US$3,250.',
    'Captive raw materials: Kuraloi coal (start Q2FY27), Sijimali bauxite and Ghogharpalli coal (H2FY27): the source of the promised US$175-200/t cost cut.',
    'BALCO potline ramp-up to full output by the end of FY27; Lanjigarh steady at 5 Mtpa.',
    'Gulf smelter restarts (EGA full output targeted for Q1 2027): the main swing factor for LME and premiums.',
    'The 3 Mtpa smelter decision and its funding plan; dividend declarations (management: 3-5% yield).',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'line', title: 'EBITDA per tonne: US$865 to US$1,756 in a year', unit: 'US$ per tonne of metal (company EBITDA)', x: QL, series: [{ name: 'EBITDA/t', values: SQ.map(q => q.usdT), fmt: 'num' }], labels: 'all', source: 'Vedanta and VAML presentations; FX implied from company cost data' },
      { type: 'line', title: 'LME up, hot-metal cost down: the margin gap widened', unit: 'US$ per tonne', x: QL, series: [{ name: 'LME aluminium', values: SQ.map(q => q.lme), fmt: 'num' }, { name: 'Hot-metal cost', values: SQ.map(q => q.cop), fmt: 'num' }], labels: 'all', source: 'Vedanta and VAML presentations' },
    ] },
    { pair: [
      { type: 'stacked', title: 'BALCO is a third of EBITDA and rising with its new potline', unit: 'EBITDA (₹ crore, company)', x: [...yrs, ...F.years], series: [{ name: 'Vedanta Aluminium', values: [...SA.map(a => a.vaEbitda), ...seg('va').adjEbitda.map(Math.round)], fmt: 'num' }, { name: 'BALCO (100%)', values: [...SA.map(a => a.balcoEbitda), ...seg('balco').adjEbitda.map(Math.round)], fmt: 'num' }], minLabel: 3000, source: 'Vedanta and VAML presentations; GAM estimates FY27-29E' },
      { type: 'column', title: `EPS: ₹30 in FY26, ₹${Math.round(F.eps[0])} in FY27E, flat after`, unit: 'EPS (₹, owners)', x: 'fin.labels', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'VAML results (FY26 re-presented); GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Metal output: flat for years, +17% by FY29E', unit: 'Aluminium production (kt)', x: [...yrs, ...F.years], series: [{ name: 'Production', values: [...SA.map(a => a.kt), ...X.BLD.kt], fmt: 'num' }], labels: 'all', source: 'Vedanta and VAML presentations; GAM estimates' },
      { type: 'line', title: `Forward EV/EBITDA since listing: ${n2(now.m)}x now, ${n2(OWN.med)}x median`, unit: 'Owners\' EV ÷ FY28E owners\' EBITDA (x)', x: thin.map(o => o.d), series: [{ name: 'Forward EV/EBITDA', values: thin.map(o => Math.round(o.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: Math.round(OWN.med * 100) / 100, text: `Median: ${n2(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'NSE prices (Screener.in); company net debt; GAM FY28E EBITDA' },
    ] },
    { pair: [
      { type: 'column', title: 'Net debt: ₹33.0K cr to ₹29.5K cr in one quarter', unit: 'Net debt (₹ crore, company)', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: [33013, 29532], fmt: 'num' }], labels: 'all', source: 'VAML Q1FY27 presentation' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 17-Jun to 18-Sep-2026 (median ₹${n0(medTp)}), GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.smelting, P3.balco, P3.integration, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
