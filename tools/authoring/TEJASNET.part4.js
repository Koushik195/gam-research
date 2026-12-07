// Tejas report, part 4: Q1FY27 and guidance, earnings quality, ownership, governance, our forecasts.
const X = require('./TEJASNET.ctx');
const { C, D, F, A, b, Q1, FY26, n0, n1, n2, wcNorm, excess, tcsNet } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const OH = D.ownership;

const guidance = {
  id: 'q1', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: revenue doubled to ₹402 cr, half of it international; loss ₹202 cr; net debt up to ₹4,277 cr',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore)', head: ['', 'Q1FY27', 'Q4FY26', 'Q1FY26', 'Comment'], wide: [4], rows: [
      ['Revenue', n0(Q1.revenue), '333', '202', 'India 50% / international 50% (5G radios to a European customer with NEC; optical and FTTx in India)'],
      ['EBITDA excl. other income (Screener)', n0(Q1.ebitdaScreener), '−118', '−136', 'Margin −25%; no large provisions disclosed this quarter'],
      ['EBIT (company definition)', n0(Q1.ebit), '−219', '−232', 'Depreciation ₹94 cr, mostly amortisation of capitalised R&D'],
      ['PBT / PAT', `${n0(Q1.pbt)} / ${n0(Q1.pat)}`, '−281 / −211', '−297 / −194', 'Interest ₹85 cr; deferred-tax credit ~25% of the pre-tax loss'],
      ['Inventory / net receivables', `${n0(Q1.inventory)} / ${n0(Q1.netReceivables)}`, '2,438 / 1,905', '2,537 / 2,969', 'Receivables net of customer advances rose ₹327 cr on higher shipments'],
      ['Net working capital / net debt', `${n0(Q1.nwc)} / ${n0(Q1.netDebt)}`, '4,138 / 3,531', '4,956 / 3,445', `Gross debt ₹${n0(Q1.grossDebt)} cr, cash ₹${n0(Q1.cash)} cr`],
      ['Order book', n0(Q1.orderBook), '1,514', '1,241', '93% India; excludes the BSNL add-on'],
    ], source: 'Q1FY27 presentation (27-Jul-2026) and call (28-Jul-2026); Q4FY26 presentation; Screener.in' } },
    { exhibit: { type: 'table', title: 'What management has said (15-Apr and 28-Jul-2026)', head: ['Topic', 'What they said', 'Our reading'], wide: [1, 2], rows: [
      ['Guidance', 'No financial guidance; FY26 "a year of transition"; FY27 "much better financial results"', 'Revenue {{F.sales.0|num}} cr in FY27E (+{{F.salesGrowth.0|pct0}})'],
      ['Profitability', 'Breakeven FY27 and PAT-positive FY28 "that\'s the goal" (Apr); positive EBITDA/EBIT first, "12 to 18 months" (Jul)', 'EBITDA {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: positive from FY28E; EBIT and PAT negative to FY29E'],
      ['BSNL add-on', '"Final stages"; expected "probably in this quarter"; same economics as the original order', 'LoI came on 27-Aug-2026; PO not by 30-Sep; ₹800 cr in FY27E'],
      ['Receivables and inventory', 'Significant BSNL collections in FY27; add-on uses much of the inventory', `We treat ₹${n0(excess)} cr of excess working capital as convertible to cash`],
      ['Costs', 'Employee costs flat; R&D "tailored"; warranty provisions "a one-off case"', 'Fixed costs ₹1,100-1,180 cr a year'],
      ['Funding', '"No proposal of fundraise" (Jan-2026)', 'No equity in our base; we think a raise or parent support is likely'],
    ], source: 'Q4FY26 call (15-Apr-2026); Q1FY27 call (28-Jul-2026); Q3FY26 call (9-Jan-2026)' } },
    { callout: '**So what:** the quarter was better on revenue and mix (international radios carry no BSNL-style performance-linked payments and are paid in 60-90 days) but not on cash: net working capital and net debt both rose. Management\'s goals have already moved once (breakeven "in FY27" became "12 to 18 months" for EBITDA) and the add-on PO it expected "in this quarter" was still an LoI at the end of September.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Heavy capitalisation, large provisions, receivables tied to acceptance',
  blocks: [
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Audit', 'Price Waterhouse Chartered Accountants LLP; unmodified opinion on FY26; key audit matter on the carrying value of intangibles under development (₹950 cr), goodwill (₹212 cr) and other intangibles (₹386 cr)', 'Amber'],
      ['R&D capitalisation', 'Capitalised ₹273 / 305 / 330 cr in FY24-26 (54% of gross R&D in FY26). Capitalisation lifts EBITDA; the cost returns as amortisation (most of FY26\'s ₹403 cr of D&A)', 'Amber'],
      ['Provisions', 'Inventory obsolescence/write-down ₹181 cr (FY25) and ₹170 cr (FY26); warranty ₹108 cr (FY26); credit-loss allowance ₹207 cr on receivables', 'Amber'],
      ['Receivables', `₹2,800 cr from TCS (BSNL) at Mar-26, paid on acceptance milestones; ₹${n0(tcsNet)} cr net of TCS's advance`, 'Amber'],
      ['PLI', '₹467.7 cr booked as other operating revenue in FY25 (equal to two-thirds of FY25 PBT of ₹698 cr); none in FY26', 'Amber'],
      ['Deferred tax', 'Losses carry a ~25-35% deferred-tax credit in reported PAT (Q1FY27: PBT −₹271 cr, PAT −₹202 cr); recoverability depends on future profits', 'Amber'],
      ['Contingent liabilities', 'Excise ₹46 cr, customs ₹33 cr, income tax ₹10 cr, GST ₹6 cr; old income-tax search matter (2018) under appeal', 'Green'],
    ], source: 'AR FY26 (auditor\'s report; MD&A 6.7-6.8; notes 6, 32.1, 32.9, 42); Q1FY27 presentation' } },
    { callout: '**Accounting flag: AMBER.** Nothing is hidden: the provisions and capitalisation are disclosed and audited by PwC. But FY25 profit was flattered by ₹468 cr of PLI and FY26-27 losses are flattered by capitalised R&D and deferred-tax credits; cash flow tells the truer story (−₹749 cr of free cash flow in FY26 after ₹1,556 cr of net receivable collections).' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 the promoter, Panatone Finvest (a Tata Sons subsidiary), held ${n2(OH.rows.Promoters)}%; foreign institutions ${n2(OH.rows.FIIs)}%, domestic institutions ${n2(OH.rows.DIIs)}% and the public ${n2(OH.rows.Public)}%, across ${(OH.shareholders / 1e5).toFixed(1)} lakh holders. Named holders above 1% at Mar-2026: ${OH.named.map(r => `${r.name} ${r.pct}%`).join('; ')}. Foreign holdings fell from 11.3% (Dec-2023) to 5.3% (Mar-2026) as BSNL deliveries ended; retail holders doubled. No promoter pledge.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Shareholding (%)', head: ['', 'Mar-2024', 'Mar-2025', 'Sep-2025', 'Mar-2026', 'Jun-2026'], rows: [
    ['Promoter (Panatone Finvest)', '55.60', '53.83', '53.66', '53.40', '53.33'], ['Foreign institutions', '11.33', '7.08', '6.24', '5.29', '5.82'], ['Domestic institutions', '4.76', '4.85', '4.79', '4.32', '4.04'], ['Public and others', '28.31', '34.24', '35.31', '36.99', '36.80'],
  ], source: 'BSE shareholding pattern via Screener.in' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A strong parent, high management turnover and thin disclosure',
  blocks: [
    { p: rup(C.corporate.management) },
    { verdicts: [
      ['Parent and board', 'Good', 'Tata Sons controls through Panatone (53%); Tata nominee chairman; new independent director (ex-Deloitte COO) from Apr-2026', 'Lenders and customers rely on Tata support (CP rated [ICRA]A1+, Jan-2026).'],
      ['Related parties', 'Adequate', 'BSNL business flows through TCS, a Tata Sons subsidiary; AGM approved up to ₹4,750 cr of FY27 sales to TCS', 'Arm\'s-length pricing is asserted; TCS is the counterparty on ₹2,800 cr of receivables.'],
      ['Management continuity', 'Weak', 'MD & CEO resigned Jun-2025; new MD & CEO Apr-2026; CFO changed May-2026; COO appointed Apr-2026', 'New team inherits the losses; credibility rests on FY27 delivery.'],
      ['Disclosure', 'Weak', 'No segment, wireless/wireline or customer split; no guidance; order-book disclosure dropped then restored; presentations uploaded minutes before calls (shareholder complaint, Apr-2026)', 'Hard to track the non-BSNL business.'],
      ['Capital allocation', 'Moderate', 'Kept R&D at ~₹600 cr a year through the bust; capex funded with debt; inventory bought a year ahead of a PO', 'A deliberate bet on technology; balance-sheet cost is high.'],
      ['Minority treatment', 'Good', 'No warrants or preferential issues to the promoter since 2021; ESOP dilution ~1%', 'No value transfer from minorities seen.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (board\'s report, AGM notice); Q4FY26 presentation and call; ICRA (9-Jan-2026)' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Earnings model', title: 'Our forecasts: EBITDA positive from FY28E; net losses of ₹{{F.pat.0|num}} / ₹{{F.pat.1|num}} / ₹{{F.pat.2|num}} cr',
  blocks: [
    { p: `Revenue ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; depreciation ₹{{F.dep.0|num}} / ₹{{F.dep.1|num}} / ₹{{F.dep.2|num}} cr (13.5% of gross block; the engine never amortises the ₹950 cr of intangibles under development); interest ₹{{as.interest.0|num}} / ₹{{as.interest.1|num}} / ₹{{as.interest.2|num}} cr; no tax charge or credit (reported losses would be ~25% smaller after deferred-tax credits). Shares 17.77 cr (FY26 loss ÷ EPS; 17.77 cr outstanding at Mar-26). Working capital at ${n1(wcNorm)}% of revenue (pre-BSNL norm) after a one-time ₹${n0(excess)} cr release of BSNL receivables and add-on inventory.` },
    { exhibit: { type: 'rows', title: 'P&L and cash flow summary (₹ crore)', from: 'FY22', rowsRef: [
      { name: 'Revenue', ref: 'fin.sales', hl: true }, { name: 'growth', ref: 'fin.salesGrowth', fmt: 'chg' },
      { name: 'EBITDA (excl. other income)', ref: 'fin.ebitda', hl: true }, { name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }, { name: 'Depreciation', ref: 'fin.dep' },
      { name: 'Net profit', ref: 'fin.pat', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Capex', ref: 'fin.capex' }, { name: 'Free cash flow', ref: 'fin.fcf' }, { name: 'Cash (gross to FY26; net of borrowings in forecasts)', ref: 'fin.treasury' }, { name: 'Net worth', ref: 'fin.netWorth' },
    ], source: 'Company, Screener.in, GAM Research estimates. Forecast FY27E free cash flow includes the working-capital build on growth; the ₹2,991 cr excess working capital is released into net cash at the start (otherTreasury), so FY27E net debt is lower than Jun-2026\'s ₹4,277 cr.' } },
    { callout: '**The street:** we found no broker estimates standing on 30-Sep-2026 (Emkay\'s and Geojit\'s last dated views predate the FY26 collapse; Geojit\'s Dec-2025 note carries no rating). So there is no consensus to compare with. Against management\'s own goals we are behind: they aim for breakeven in FY27 and profit in FY28; we have EBITDA turning positive in FY28E and net losses through FY29E, because revenue stays below the ~₹3,500 cr the cost base needs.' },
  ],
};

module.exports = { guidance, quality, ownership, governance, forecasts };
