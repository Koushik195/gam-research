// Happy Forgings report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance, forecasts vs street.
const X = require('./HAPPYFORGE.ctx');
const { C, D, F, A, b, n0, n1, pc, pc1, MO, MN, shares } = X;
const Q = C.q1fy27, G = C.guidance, OH = D.ownership, RM = C.remunerationFY26;
const yoy = (a, p) => pc1((a / p - 1) * 100);

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: record quarter, revenue +27%, margin 31.3%; guidance for FY27 is conservative',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Finished-goods volume (tonnes)', n0(Q.volumePriorMT), n0(Q.volumeMT), yoy(Q.volumeMT, Q.volumePriorMT)],
      ['Realisation (₹ per kg)', n0(Q.realisationPriorKg), n0(Q.realisationKg), yoy(Q.realisationKg, Q.realisationPriorKg)],
      ['Revenue', n0(Q.revenuePrior), n0(Q.revenue), yoy(Q.revenue, Q.revenuePrior)],
      ['Gross margin', `${Q.grossMarginPriorPct}%`, `${Q.grossMarginPct}%`, '+276bp'],
      ['EBITDA', n0(Q.ebitdaPrior), n0(Q.ebitda), yoy(Q.ebitda, Q.ebitdaPrior)],
      ['  margin', `${Q.ebitdaMarginPriorPct}%`, `${Q.ebitdaMarginPct}%`, '+275bp'],
      ['EBITDA per kg (₹)', n0(Q.ebitdaPerKgPrior), n0(Q.ebitdaPerKg), yoy(Q.ebitdaPerKg, Q.ebitdaPerKgPrior)],
      ['Profit before tax', n0(Q.pbtPrior), n0(Q.pbt), yoy(Q.pbt, Q.pbtPrior)],
      { hl: true, cells: ['**Net profit**', `**${n0(Q.patPrior)}**`, `**${n0(Q.pat)}**`, `**${yoy(Q.pat, Q.patPrior)}**`] },
      ['EPS (₹, diluted)', n1(Q.epsPrior), n1(Q.eps), yoy(Q.eps, Q.epsPrior)],
    ], source: 'Q1FY27 investor presentation (4-Aug-2026)' } },
    { bullets: [
      '**Fourth quarter in a row above 30% EBITDA margin**, and PAT margin above 20% for the first time (20.4%).',
      '**Price increases:** agreed with Indian OEMs after ~3 years; ~30% of the benefit in Q1, the rest from Q2. Exports were helped by a weaker rupee.',
      '**Freight:** container rates up from ~USD2,000 to ~USD6,000; ~75% passed through; the company expects to recover ~USD4,500 of a USD6,000 rate.',
      `**Capacity:** forging ${n0(C.business.capacity.forgingMT.Q1FY27)} t (59% used), machining ${n0(C.business.capacity.machiningMT.Q1FY27)} t (78% used); the 14,000T press is 65-70% used with ~30% headroom after moving parts to the new 10,000T line.`,
      `**Working capital:** inventory ~${Q.inventoryDays} days, receivables stable (MD).`,
    ] },
    { exhibit: { type: 'table', title: 'What management said (May and Aug-2026) and what we model', head: ['Topic', 'What was said', 'Our view'], wide: [1, 2], rows: [
      ['Volume FY27', G.volumeFY27, 'Q1 +23%. Our revenue +{{F.salesGrowth.0|n1}}% includes ~3-4% price and mix'],
      ['Margin', G.marginFY27, 'We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}'],
      ['Pricing', G.pricing, 'Supports Q2-Q4 margins against freight and input costs'],
      ['Capex', G.capex, 'We model ₹480 / 330 / 300 cr'],
      ['Order book', G.orderBook, 'We assume a slower ramp than the 2-3 years quoted'],
      ['Mix', G.industrialDoubling, `Our FY29E: industrials + PV ~${Math.round(X.share('industrial')[2] + X.share('pv')[2])}% of revenue`],
      ['Market share', G.marketShare, 'Inside our CV +12% and farm +18% for FY27E'],
    ], source: 'Q4FY26 call (May-2026) and Q1FY27 call (5-Aug-2026)' } },
    { callout: '**Track record:** management guided "late-teen volume growth" for FY27 in May and delivered +23% in Q1, and EBITDA margin has not fallen in any year since FY22 (26.8% in FY22, 30.4% in FY26). The record of slipping is in exports, which have disappointed for two years, and in timing of new capacity (the 4,000T press was due "by first quarter" and came in Q1).' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean and cash-backed; the risk is capex timing, not accounting',
  blocks: [
    { bullets: [
      `**Cash conversion.** Operating cash flow was 64% of EBITDA over FY21-26 and ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% in FY26 (working capital released); free cash flow was negative in four of six years because of capex, not because profits failed to turn into cash.`,
      '**One-offs are small.** FY25 other income included ₹6.4 cr of insurance income (₹4.8 cr after tax), which the company itself strips out; Q4FY26 had a ~₹4.5 cr forex loss. There are no exceptional items in FY24-Q1FY27.',
      '**Other income is ~7-9% of profit before tax** (₹31 cr in FY26): interest and fund gains on the IPO cash and export-related exchange. It falls as the cash goes into the heavy line.',
      '**Capitalisation.** CWIP rose from ₹123 cr (Mar-25) to ₹237 cr (Mar-26) as the heavy line was built; depreciation steps up when it is capitalised (our FY28E ₹{{F.dep.1|num}} cr vs ₹89 cr in FY26).',
      '**Related parties are small** and at arm\'s length (sales of ₹22.8 cr to Bonfiglioli Transmissions, where a director sits on the board; ₹0.1 cr with a promoter-group steel company). Auditors: S R Batliboi & Co (EY network).',
    ] },
    { callout: '**Accounting flag: GREEN.** A single-plant-cluster, single-segment manufacturer with no subsidiaries in operation, small related-party flows, a Big-4 network auditor and profits that convert to cash. The thing to watch is the capitalisation of the heavy line and its depreciation life.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter group (the Garg family) held ${OH.categories.promoters}%, domestic institutions ${OH.categories.dii}% (mutual funds ${OH.mar26Detail.mutualFunds}% and AIFs ${OH.mar26Detail.aif}% at Mar-2026), foreign portfolio investors ${OH.categories.fii}% and the public ${OH.categories.public}%, across ${n0(OH.shareholders)} shareholders. Free float is only ~22%. ${OH.mps}` },
  ...base.blocks,
  { callout: '**Our read:** a family-controlled company with Indian mutual funds as the main outside owners. Two consequences: a small float makes the stock volatile in both directions (it fell 39% from its 2024 high to Apr-2025 and then more than doubled), and the promoters have to sell ~3.5% of the company (or the company issue shares) to meet the public-float rule, an overhang of roughly ₹670 cr at the 30-Sep price.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a founder family with a clean record, modest pay and a professional board',
  blocks: [
    { p: `Management: ${C.management.map(([nm, r]) => `${nm} (${r})`).join('; ')}. Board: ${C.board}. ${C.auditors}.` },
    { verdicts: [
      ['Promoter pay', 'Good', `FY26 pay of the three family directors ₹${n1(RM.paritoshKumar + RM.ashishGarg + RM.meghaGarg)} cr (~2.2% of PBT); no increase in FY26.`, 'Not excessive for a ₹400 cr-PBT company.'],
      ['Related-party dealings', 'Good', C.relatedParties, 'Small and disclosed.'],
      ['Board and audit', 'Good', 'Half the board independent; independent directors chair three of five committees; S R Batliboi audits.', 'Adequate for a mid-cap.'],
      ['Capital allocation', 'Good', 'Organic growth funded from cash flow; no acquisitions; dividends ~12% of profit; IPO cash kept for the heavy line.', 'Disciplined, but returns have fallen while capacity is built.'],
      ['Disclosure', 'Mixed', 'Volumes, realisation, mix by segment and geography, capacity and utilisation each quarter; customers not named; order book only as "peak annual revenue".', 'Better than most peers on operations; vague on the order book.'],
      ['Public float', 'Watch', `Promoters ${OH.categories.promoters}%: must reach 75% within three years of the Dec-2023 listing (our reading of the rule).`, 'A supply overhang, not a governance failure.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board\'s report, Form AOC-2, corporate governance report); shareholding pattern Jun-2026' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: `Our forecasts: EPS ₹${n1(F.eps[1])} in FY28E, below the street on revenue and margin`,
  blocks: [
    { p: `We build revenue from five end markets (CV, farm, industrials, off-highway, PV), apply an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, depreciate the gross block at 6.5% with capex of ₹480 / 330 / 300 cr, take other income of ₹36 / 28 / 30 cr (interest on the liquid assets, falling as capex uses them), interest of ₹12-16 cr and tax of 25.3%. EPS is on ${n1(shares)} cr diluted shares. The engine holds operating working capital at its FY26 share of revenue (~45%, which includes capital advances), so our cash flow is more conservative than the company's FY26 conversion. Every assumption, with our reasoning, is in the Excel model's Assumptions sheet.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Other income', ref: 'fin.otherIncome' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n1' }, { name: 'EPS growth', ref: 'fin.epsGrowth', fmt: 'chg' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'ROE', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, GAM Research estimates' } },
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026)', head: ['', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E', 'GAM FY29E', 'MOSL FY29E'], rows: [
      ['Revenue (₹ cr)', '{{F.sales.0|num}}', n0(MO.revenue.FY27E), '{{F.sales.1|num}}', n0(MO.revenue.FY28E), '{{F.sales.2|num}}', n0(MO.revenue.FY29E)],
      ['EBITDA (₹ cr)', '{{F.ebitda.0|num}}', n0(MO.ebitda.FY27E), '{{F.ebitda.1|num}}', n0(MO.ebitda.FY28E), '{{F.ebitda.2|num}}', n0(MO.ebitda.FY29E)],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(MO.eps.FY27E), '{{F.eps.1|n1}}', n1(MO.eps.FY28E), '{{F.eps.2|n1}}', n1(MO.eps.FY29E)],
    ], source: `Motilal Oswal company update (15-Sep-2026; revenue and EBITDA rounded to ₹0.1 bn). MNCL (6-Aug-2026) models revenue/EBITDA/PAT CAGR of 22%/25%/23% over FY26-28E (FY28E PAT ~₹${n0(302 * 1.23 * 1.23)} cr on our arithmetic); ICICI Securities' estimates were not public.` } },
    { callout: `Our FY28E EPS (₹${n1(F.eps[1])}) is ${Math.round((1 - F.eps[1] / MO.eps.FY28E) * 100)}% below Motilal Oswal's ₹${n1(MO.eps.FY28E)} and ${Math.round((1 - F.pat[1] / (302 * 1.23 * 1.23)) * 100)}% below MNCL's implied profit. The gap is revenue (MOSL ~₹${n0(MO.revenue.FY28E)} cr vs our ₹${n0(F.sales[1])} cr: we ramp the order book and the heavy line more slowly) and margin (MOSL ~${n1(MO.ebitda.FY28E / MO.revenue.FY28E * 100)}% vs our ${n1(F.ebitdaMargin[1])}%). If the order book converts on management's timetable, our numbers are too low; that is the bull case.` },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
