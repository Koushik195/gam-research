// Bagmane Prime Office REIT report, part 5: street view, valuation (forward distribution yield; derivation), risks and summary.
const X = require('./BAGMANE.ctx');
const { D, F, V, AS, n0, n1, n2, pc2, price, dpu, sepDpu, base, tp, rating, yStat, yNow, yNowSep, pdpuNow, MV, MVlist, MVall, priceMed, SENS, CROSS, navRows, peerPnav, NAVU, pNav, KE, G, dpu30, ddm, dcfM, shortDate, shortName, dpuBull, dpuBear, buyAt, sellAt, ruleText, SC, VAL } = X;
const rs = s => s.replace(/\bRs ?(?=\d)/g, '₹');
const bull = VAL.valueCase(dpuBull, 0.25), bear = VAL.valueCase(dpuBear, 0.75);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: seven brokers cover Bagmane, but no target price was public by 30-Sep-2026; office REITs are valued on forward yield or NAV',
  blocks: [
    { p: rs(D.street._note) + ' We therefore have no street median. The public notes were IPO notes that restated the manager\'s projections as yields on the ₹100 issue price.' },
    { exhibit: { type: 'table', title: 'Public views on or before 30-Sep-2026', head: ['Source', 'Date', 'Rating', 'Target', 'Method'], wide: [4], rows: D.street.rows.map(s => [s.broker, shortDate(s.date), s.rating, s.tp ? n0(s.tp) : '–', rs(s.method)]), source: 'SBI Securities, Ventura (via Trendlyne), Chittorgarh' } },
    { exhibit: { type: 'table', title: 'How brokers value other Indian office REITs (method evidence)', head: ['Broker', 'Date', 'Method'], wide: [2], rows: D.street.methodEvidence.map(s => [s.broker, shortDate(s.date), rs(s.method)]), source: 'BOB Capital (12-Aug-2026); Business Standard reports of Nuvama and JM Financial notes (Dec-2025)' } },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], rows: D.critiques.map(r => [rs(r)]), source: 'FOD; Q1FY27 call; GAM Research' } },
  ],
};

const derivRows = [
  ['1. Own one-year-forward yield', `FY28E DPU ₹${n2(dpu[1])} ÷ each daily close, 15-Jun to 30-Sep-2026 (${yStat.n} days; the listing month skipped). Median price ₹${n2(priceMed)}`, `${n2(yStat.med)}%`],
  ['2. Trough rule', 'Not applicable: one forward year (FY28E) throughout, distributions contracted', '–'],
  ['3. REIT-set move, same window', `${MV.rows.map(r => `${shortName(r.sym)} ${pc2(r.move)}`).join(', ')} (yield at 30-Sep vs own median; price-based, forward DPU constant inside FY27)`, pc2(MV.med)],
  ['4. Target yield', `${n2(yStat.med)}% × (1 ${MV.med >= 0 ? '+' : '−'} ${n2(Math.abs(MV.med) / 100 * 100)}%) = ${n2(yStat.med * (1 + MV.med / 100))}%, to the nearest 0.05 pp`, `**${n2(base.target)}%**`],
  ['5. Sep-28E DPU', `½ FY28E ₹${n2(dpu[1])} + ½ FY29E ₹${n2(dpu[2])}`, `₹${n2(sepDpu)}`],
  ['6. Value', `₹${n2(sepDpu)} ÷ ${n2(base.target)}% = ₹${n2(base.value)}, rounded to ₹1`, '**{{dcf.tp|inr}}**'],
];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${n2(base.target)}% on Sep-28E DPU gives {{dcf.tp|inr}} (${rating}); NAV, dividend-discount and DCF cross-checks sit at ₹${n0(Math.min(...CROSS.slice(1).map(c => c.value)))}-${n0(Math.max(...CROSS.slice(1).map(c => c.value)))}`,
  blocks: [
    { h: 'Method' },
    { p: 'A REIT is bought for its distributions. Brokers value Indian office REITs either on a **forward distribution yield** (equivalently a price-to-DPU multiple: BOB Capital uses 15.4x forward DPU for Brookfield India REIT) or on a **DCF of cash flows tied to NAV** (Nuvama, JM Financial). The house rule needs a multiple with a history, so we use the yield: the stock\'s own one-year-forward yield median, adjusted by how far the other listed office REITs have moved against their own medians over the same window, applied to Sep-28E DPU. NAV and two DCFs are cross-checks. The engine has no REIT layout: the value is carried as one line of a sum-of-the-parts (Sep-28E DPU × 340 crore units ÷ target yield), written by our valuation script; the Excel model shows the same line.' },
    { p: `**Thin own history.** Bagmane listed on 14-May-2026, four and a half months before our as-of date. Our recently-listed rule skips the listing month, leaving ${yStat.n} trading days. That is enough for a median but not for a cycle; we flag it on the cover. The units traded in a narrow band (forward yield ${n2(yStat.min)}% to ${n2(yStat.max)}%), so the median is close to the 30-Sep level (${n2(yNow)}%).` },
    { exhibit: { type: 'table', title: 'Multiple derivation', head: ['Step', 'Detail', 'Result'], wide: [1], rows: derivRows, source: 'Screener.in daily closes (REITs trade in NSE\'s RR series; the 30-Sep close is Screener\'s); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Valuation and scenarios', head: ['', 'Bear', 'Base', 'Bull'], rows: [
      ['FY28E DPU (₹)', n2(dpuBear[1]), n2(dpu[1]), n2(dpuBull[1])], ['FY29E DPU (₹)', n2(dpuBear[2]), n2(dpu[2]), n2(dpuBull[2])], ['Sep-28E DPU (₹)', n2(bear.sep), n2(sepDpu), n2(bull.sep)],
      ['Own yield in the window', `75th pct ${n2(yStat.p75)}%`, `median ${n2(yStat.med)}%`, `25th pct ${n2(yStat.p25)}%`], ['Target yield (× set move, 0.05 pp)', `${n2(bear.target)}%`, `${n2(base.target)}%`, `${n2(bull.target)}%`],
      { hl: true, cells: ['**Value (₹ per unit)**', '**{{scen.bear.tp|inr}}**', '**{{dcf.tp|inr}}**', '**{{scen.bull.tp|inr}}**'] }, ['vs price', '{{scen.bear.upside|chg}}', '{{dcf.upside|chg}}', '{{scen.bull.upside|chg}}'],
    ], source: 'GAM Research. Scenario DPU = base DPU plus the change in model profit (interest and capex unchanged)' } },
    { pair: [
      { type: 'hbar', title: 'Sensitivities', unit: '12-month value (₹ per unit)', x: SENS.map(r => r.name), series: [{ name: 'Value', values: SENS.map(r => r.tp), fmt: 'inr' }], labels: 'all', highlight: SENS[0].name, lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'GAM Research' },
      { type: 'hbar', title: `Office REITs: price ÷ last NAV in the offer document, 30-Sep-2026`, unit: 'x', x: [...navRows.map(r => shortName(r.sym)), 'Bagmane'], series: [{ name: 'P/NAV', values: [...navRows.map(r => Math.round(r.pnav * 100) / 100), Math.round(pNav * 100) / 100], fmt: 'x' }], labels: 'all', highlight: 'Bagmane', source: 'FOD p.416 (NAVs: Embassy, Mindspace Mar-2026; Brookfield, Knowledge Realty Sep-2025); Screener.in closes' },
    ] },
    { exhibit: { type: 'table', title: 'Sensitivity rows', head: ['Case', 'Value (₹)', 'vs price', 'Rating', 'Note'], rows: SENS.map(r => [r.name, n0(r.tp), `${r.up >= 0 ? '+' : '−'}${Math.abs(r.up).toFixed(1)}%`, r.rating, r.note]), source: 'GAM Research' } },
    { h: 'Cross-checks' },
    { bullets: [
      `**NAV.** The offer document's NAV is ₹${n2(NAVU)} a unit (Dec-2025); the units trade at ${n2(pNav)}x. The four office REITs trade at ${navRows.map(r => `${shortName(r.sym)} ${n2(r.pnav)}x`).join(', ')} of the NAVs quoted in the same document (median ${n2(peerPnav)}x), which gives ₹${n0(CROSS[1].value)}. Their NAVs are older (two are Sep-2025), so this is a rough check.`,
      `**Dividend discount.** FY28E-FY29E GAM DPU, FY30E ₹${n2(dpu30)} (the projection scaled to our FY29E), then ${G}% growth, at a ${KE}% cost of equity, valued at Sep-2027: ₹${n0(ddm)}.`,
      `**DCF (engine).** Free cash flow to the firm for ten years at an 11.0% WACC and 5% terminal growth, less net debt: ₹${n0(dcfM.value)}. It is lower because capex (Cosmos, hotels) comes before the rent.`,
      `**Implied multiple.** At {{dcf.tp|inr}}, the units would trade at ${n1(tp / dpu[1])}x FY28E DPU (now ${n1(pdpuNow)}x); BOB Capital's 15.4x for Brookfield would give ₹${n0(15.4 * dpu[1])}.`,
    ] },
    { callout: `**Reading the result.** The rule gives a value almost exactly at the price: the own window is short and the units barely moved, and the REIT set was flat over the same weeks. ${ruleText} At {{dcf.tp|inr}} that means BUY below ₹${n0(buyAt)} and SELL above ₹${n0(sellAt)}.` },
  ],
};

const risks = {
  id: 'risks', nav: 'Risks & summary', kicker: 'Risks', title: 'Risks and summary: what you buy is a 5.8% forward yield growing about 5% a year; what could go wrong is Bengaluru technology demand',
  blocks: [
    { exhibit: { type: 'table', title: 'Key risks', head: ['Risk', 'What would happen', 'Sign to watch'], wide: [1], rows: [
      ['Technology GCC slowdown', 'Slower leasing at Cosmos, weaker renewals; all six parks in one city', 'Bengaluru net absorption; tenant consolidations (one at World Technology Centre in Q1)'],
      ['Cosmos lease-up', 'FY28 DPU below the projection (our base already assumes six months\' delay)', 'Leasing update with the Q2 results'],
      ['Interest rates', 'All debt floating; higher rates cut NDCF and raise the yield investors ask', '10-year government bond yield; REIT yields'],
      ['Related-party acquisitions', 'ROFO bought at a full price or with units below NAV dilutes DPU', 'Terms of the first ROFO offer'],
      ['Hotels', 'Cost overrun, slow ramp-up, lower margin than offices', 'Operator agreement; completion date'],
      ['Tax and regulation', 'Changes to how REIT dividends or SPV income are taxed', 'The tax change management called beneficial'],
      ['Liquidity', 'Free float about 17%; large unit sales by early investors', 'Lock-in expiries; index inclusion'],
    ], source: 'GAM Research' } },
    { bullets: [
      `**What you buy:** Grade A+ Bengaluru office parks, ${X.PR.committedOccupancyJun26}% committed, with a forward yield of ${n2(yNow)}% on FY28E DPU (${n2(yNowSep)}% on Sep-28E) and contracted growth of about 5% a year.`,
      `**What you pay:** ${n2(pNav)}x the offer document's NAV and a yield just below the stock's own median since June.`,
      `**Rating: ${rating}, value {{dcf.tp|inr}} ({{dcf.upside|chg}}).** Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.`,
      `**How we would act:** accumulate below ₹${n0(buyAt)} (a ${n2(sepDpu / buyAt * 100)}% yield on Sep-28E DPU); a ROFO purchase at a yield well above the cost of debt would make us raise DPU.`,
    ] },
  ],
};

module.exports = { street, valuation, risks };
