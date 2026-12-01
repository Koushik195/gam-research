// VBL report, part 4: costs, margins and capacity; moat scorecard; Q2CY26 results and guidance.
const X = require('./VBL.ctx');
const { C, D, F, A, b, n0, n1, n2, pc, SA, Q2, H1, Y25, H2E, H2A, cy } = X;
const AL = A.labels.map(cy), i0 = AL.indexOf('CY19');

const costs = {
  id: 'costs', nav: 'Costs, margins & capacity', kicker: 'Margins', title: 'Margins: scale and early buying have offset weaker pricing so far',
  blocks: [
    { p: `Materials (concentrate from PepsiCo, sugar, PET resin and preforms, cans, glass, closures) take ~45% of revenue, employees ~10% and other costs (freight, power, marketing, repairs) ~22%. Gross margin has been remarkably steady at 55-56% since CY23 (55.2% in CY25, 55.0% in Q2CY26) despite falling Indian realisation, for three reasons: (1) low/no-sugar products (73% of volume) use less sugar; (2) VBL buys raw materials months ahead (in 2026 it was "completely covered" for Q2 and partly for Q3 before the West Asia crisis lifted PET prices; costs are averaged, so part of the higher-cost stock reaches the P&L in Q3); (3) the new plants are bigger (1,000 bottles a minute against 200) and backward-integrated, and VBL closed some small, old plants. Operating leverage does the rest: India EBITDA margin rose 112 bp in Q1CY26 and 38 bp in Q2CY26. Consolidated margin fell 76 bp in Q2CY26 only because Twizza consolidates at lower margins.` },
    { pair: [
      { type: 'line', title: 'Cost structure: materials ~45%, employees ~10%, other ~22% of revenue', unit: '% of revenue', x: AL.slice(i0), series: [{ name: 'Materials', values: A.materialPct.slice(i0), fmt: 'pct0' }, { name: 'Employees', values: A.employeePct.slice(i0), fmt: 'pct0' }, { name: 'Other costs', values: A.otherCostPct.slice(i0), fmt: 'pct0' }], labels: 'last', source: 'Screener.in cost schedules (consolidated)' },
      { type: 'column', title: 'EBITDA per case: India ~₹45, International ~₹35', unit: 'EBITDA per unit case (₹)', x: SA.map(a => a.fy), series: [{ name: 'India', values: SA.map(a => Math.round(a.indiaEbitda / a.indiaVolume * 10)), fmt: 'num' }, { name: 'International', values: SA.map(a => Math.round(a.intlEbitda / a.intlVolume * 10)), fmt: 'num' }], labels: 'all', source: 'Screener standalone/consolidated; company volumes' },
    ] },
    { p: `**Capacity and utilisation.** VBL added ~20% capacity in 2025 (four greenfield plants: Prayagraj, Buxar, Damtal, Mendipathar) and 40-45% over CY24-25, and says it now has 50% more capacity than CY25 volume. Capacity is sized for the peak April-June quarter. On our rough arithmetic (1.5x India's Q2CY25 volume of 303 mn cases ≈ 454 mn a quarter), Q2CY26's 347 mn cases used ~76% of Indian peak capacity, which is why India capex is low in CY26 (< ₹500-600 cr) and depreciation, not capex, is the cost to absorb (₹${n0(H1.depreciation)} cr in H1CY26, +32%).` },
    { exhibit: { type: 'table', title: 'Margin bridge: what we assume for CY26E', head: ['', 'H1CY26 (reported)', 'H2CY25 (reported)', 'H2CY26E', 'CY26E'], rows: [
      ['Revenue (₹ cr)', n0(H1.netRevenue), n0(H2A.rev), n0(H2E.rev), '{{F.sales.0|num}}'],
      ['EBITDA (₹ cr)', n0(H1.ebitda), n0(H2A.ebitda), n0(H2E.ebitda), '{{F.ebitda.0|num}}'],
      ['EBITDA margin', n1(H1.ebitdaMarginPct) + '%', n1(H2A.ebitda / H2A.rev * 100) + '%', n1(H2E.ebitda / H2E.rev * 100) + '%', '{{F.ebitdaMargin.0|pct}}'],
    ], source: 'Company presentations (as reported); GAM estimates. H2CY26E margin assumes Twizza dilution and Q3 raw-material cost catch-up.' } },
    { callout: `**Our view:** we keep EBITDA margin at {{F.ebitdaMargin.0|pct}} in CY26E, {{F.ebitdaMargin.1|pct}} and {{F.ebitdaMargin.2|pct}} after, close to CY25's ${n1(A.ebitdaMargin[b])}%. Management's own comfort zone is "21% and above"; it has beaten that for three years. A 1 pp swing in margin moves our CY27E EPS by ~₹${n2(F.sales[1] * 0.01 * 0.76 / F.shares)} (~${Math.round(F.sales[1] * 0.01 * 0.76 / F.shares / F.eps[1] * 100)}%).` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat scorecard: a strong but borrowed moat',
  blocks: [
    { verdicts: D.moat.map(([dim, ev, sw]) => [dim, /Weak/.test(sw) ? 'Weak' : /Middling|contestable/.test(sw) ? 'Moderate' : 'Strong', ev, sw]), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'Company filings and calls, CRISIL, NielsenIQ via ET Retail; GAM Research' },
    { callout: '**Honest verdict:** VBL has a real moat in execution (cost per case, reach, coolers, capacity) and a contractual moat (exclusivity to 2049). It does not own the brands and has shown little pricing power since Campa arrived: the moat protects volume, not price. A bottler with ROCE of ~20% and falling realisation deserves a premium to the market, not the 50-70x it was paid in 2024.' },
  ],
};

const qrow = (k, a, c, f = n0) => [k, f(a), f(c), a && c ? pc((a / c - 1) * 100) : '–'];
const guidance = {
  id: 'guidance', nav: 'Q2CY26 & guidance', kicker: 'Latest quarter', title: 'Q2CY26: volumes +20%, margins down 76 bp on Twizza, profit +15%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q2CY26 (Apr-Jun 2026) vs Q2CY25, as reported', head: ['', 'Q2CY26', 'Q2CY25', 'Change'], rows: [
      qrow('Volume (mn cases)', 466.7, 389.7, n1), qrow('of which India', 346.5, 302.9, n1), qrow('of which International (incl. Twizza 11.8)', 120.2, 86.8, n1),
      qrow('Net revenue (₹ cr)', 8451.2, 7017.4), qrow('Beverage revenue per case (₹)', 175.3, 173.2, n1), qrow('EBITDA (₹ cr)', 2343.0, 1998.8),
      ['EBITDA margin', '27.7%', '28.5%', '−76 bp'], qrow('Depreciation (₹ cr)', 409.0, 306.2), qrow('Finance cost (₹ cr)', 56.9, 36.5), qrow('Other income (₹ cr)', 104.4, 77.2),
      qrow('Net profit after minorities (₹ cr)', 1520.8, 1317.0),
    ], source: 'Q2CY26 results presentation (28-Jul-2026); attributable profit per MOSL quarterly table' } },
    { p: `**What we learned on the 28-Jul call.** India grew 20%+ every month from March except April (flat, rain), and July continued at 20%+. Management will not chase the ₹10 price point ("non-profitable"). Dairy grew 40% and Nimbooz 30%; African snacks 50%. It estimates the industry grew ~20% (Campa ~50%). Raw materials for Q3 are bought; part of the higher cost hit Q2 and "the balance would come in Q3". The FSSAI asked the industry to drop the word "energy" from labels, which dented Sting in June-July. The group (not VBL) hired an ex-Diageo executive for new ventures.` },
    { exhibit: { type: 'table', title: 'Guidance and commitments as of 30-Sep-2026', head: ['Item', 'What management said', 'Source'], wide: [1], rows: C.guidance.map(g => [g.item, g.text, g.src.replace(/q(\d)call/g, (m, q) => `Q${q === '4' ? '4CY25' : q + 'CY26'} call`)]), source: 'VBL call transcripts (Feb, Apr, Jul-2026)' } },
    { callout: `**Our read:** demand is fine; the risks are price and cost. H1CY26 EPS was ₹${n2(H1.patOwners / X.shares)} (+${Math.round((H1.patOwners / (726.5 + 1317.0) - 1) * 100)}% on H1CY25 of ₹${n2((726.5 + 1317.0) / 338.1)}). We expect H2 EPS to fall to ~₹${n2(H2E.eps)} from ₹${n2(H2A.epsOwners)}: higher depreciation and interest, and no currency gains (H2CY25 other income was ₹247 cr).` },
  ],
};

module.exports = { costs, moat, guidance };
