// Aether Industries report, part 4: moat, margins, earnings quality, capital & returns, ownership, governance.
const X = require('./AETHER.val');
const { C, D, A, F, AS, SA, n0, n1, b, ai, epsRep, epsEx, FIRE, FY26: f, Q1, YRS } = X;
const OW = D.ownership;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: strong chemistry and sticky contracts; weak on diversification and capital efficiency',
  blocks: [
    { p: 'A moat is a lasting advantage that lets a company earn more than its cost of capital for longer than rivals. Aether has a genuine skill: difficult process chemistry, scaled up quickly in one of India\'s largest pilot plants, which is why Baker Hughes, Milliken and Dow work with a company of its size. Its contracts add switching costs: a customer that has qualified a molecule in a dedicated plant does not move it lightly. But a moat must show up in returns, and Aether\'s ROE has been 5-10% since listing, below a ~12.5% cost of equity, because the plants and inventory needed to win contracts absorb the profits.' },
    { verdicts: D.moat.map(m => [m.factor, m.score, m.evidence, m.score]), head: ['Factor', 'Score', 'Evidence', 'Detail'], title: 'Moat scorecard: one strong, two moderate, two weak', source: 'AR FY26; Q4FY26 and Q1FY27 calls; Screener.in; GAM Research' },
    { callout: '**Verdict:** a narrow moat in capability, not yet in economics. The contract model can earn good returns once plants are full; until then Aether earns less than its cost of capital.' },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins', kicker: 'Profitability', title: 'Margins: ~31% EBITDA is good for an intermediates maker; we hold 30.5-31.5% as CEM mix offsets LSM price normalisation and Magnum start-up costs',
  blocks: [
    { p: `Aether's EBITDA margin (Screener basis, before other income) was 28.5% in FY22, 28.6% in FY23, 22.1% in FY24 (fire), 28.9% in FY25 and ${n1(A.ebitdaMargin[b])}% in FY26, which includes ~₹15-26 cr of loss-of-profit insurance claim (~30.5% without). Q1FY27 was 31.5% with gross margin of 49.8% (47.9% a year earlier) as LSM price increases were passed on. Employee costs rose to 5.4% of revenue (FY26) as the R&D and leadership teams grew. Management guides ~30% for FY27 (29-30%) and says CEM earns 28-30%+, so the mix shift does not by itself lift margins much.` },
    { pair: [
      { type: 'line', title: 'Gross and EBITDA margins', unit: '% of revenue', x: SA.map(s => s.fy), series: [{ name: 'Gross margin', values: SA.map(s => s.grossMarginPct), fmt: 'pct' }, { name: 'EBITDA margin', values: SA.map(s => s.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'AR FY26 p.19 (gross margin = 100 − material cost incl. inventory change); Screener.in' },
      { type: 'column', title: 'EBITDA margin: actual and forecast', unit: '%', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EBITDA margin', values: [...['FY24', 'FY25', 'FY26'].map(y => Math.round(A.ebitdaMargin[ai(y)] * 10) / 10), ...F.ebitdaMargin], fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** we keep margins flat-to-slightly up ({{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}) where HSIE has 30.6% / 32.6% / 32.5%. LSM prices lifted by the Middle East shock are a near-term gain that management itself expects to fade, and each new Magnum block carries costs before it fills.' },
  ],
};

const tx = v => n1(-v * (1 - X.TAXR));
const earnings = {
  id: 'earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: AMBER. Fire-related items in every year FY24-26, capitalised interest, short-term debt used for capex, and cash conversion of ~40%',
  blocks: [
    { exhibit: { type: 'table', title: 'Fire-related items in the P&L (₹ crore, pre-tax)', head: ['', 'FY24', 'FY25', 'FY26', 'Where it sits'], wide: [4], rows: [
      ['Inventory written off / claim received', '−13.9', '+11.2', '−7.0 (Mar-26 warehouse fire)', 'Cost of materials (inside EBITDA)'],
      ['Loss-of-profit (FLOP) insurance claim', '–', '–', '+25.8', 'Revenue (other operating revenue)'],
      ['Exceptional items (excess insurance premium, other)', '−13.8', '−11.9', '−9.0', 'Below EBITDA (Screener: other income)'],
      { hl: true, cells: ['**Net, pre-tax**', `**${n1(FIRE[2024])}**`, `**${n1(FIRE[2025])}**`, `**+${n1(FIRE[2026])}**`, ''] },
      ['EPS: reported → before fire items (₹)', `${epsRep[2024]} → ${n1(epsEx(2024))}`, `${epsRep[2025]} → ${n1(epsEx(2025))}`, `${epsRep[2026]} → ${n1(epsEx(2026))}`, 'Tax at 25.17%'],
    ], source: 'AR FY26 notes 30, 33, 38, 53; AR FY25; Q4FY26 call' } },
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Item', 'What we found'], wide: [1], rows: C.accounting.map(x => [x.item, x.effect]), source: X.C.accountingSrc } },
    { p: `**Cash conversion.** Operating cash flow was ₹${n0(A.cfo[b])} cr in FY26, ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA (₹100 cr / 41% in FY25), because inventory rose by ₹140 cr and receivables by ₹101 cr. Over FY21-26 Aether generated ₹${n0(X.cfo6)} cr of operating cash flow against ~₹${n0(X.capex6)} cr of capex. The auditor (Suresh I Surana & Associates) gave a clean opinion; the CARO report flags ₹212 cr of short-term borrowings used for long-term purposes.` },
    { callout: '**Flag: AMBER.** Nothing suggests manipulation, and the fire items are disclosed. But reported profit has been moved by one-offs every year since FY24, the FY26 headline growth (+39%) flatters the underlying (+33%), and profits are not yet turning into cash.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Returns', title: `Capital allocation: ₹1,377 cr raised, ~₹${n0(X.capex6)} cr spent in six years, ROE ~9%; we see ROE reaching only {{F.roe.2|pct}} by FY29E`,
  blocks: [
    { p: `Aether has never paid a dividend. It has funded growth with the IPO (₹627 cr fresh, Jun-2022), a QIP (₹750 cr, Jun-2023; used for capex ₹183 + 330 cr, working capital ₹45 cr and general purposes ₹171 cr per the AR) and, since FY26, bank debt. Gross block rose from ₹305 cr (FY22) to ₹${n0(A.grossBlock[b])} cr (FY26) and CWIP is ₹${n0(A.cwip[b])} cr. Revenue per rupee of gross block is ~0.7x, against the 1.5-1.75x management targets for Magnum. ROCE (Screener) was 33% in FY22, 18% in FY23, 7% in FY24, 10% in FY25 and 12% in FY26.` },
    { pair: [
      { type: 'line', title: 'ROE and ROCE: below the cost of capital since FY24', unit: '%', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'ROE', values: [...A.roe.slice(ai('FY22')).map(v => Math.round(v * 10) / 10), ...F.roe.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }, { name: 'ROCE (Screener; forecast = engine)', values: [...A.roce.slice(ai('FY22')), ...F.roce.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'last', min: 0, max: 40, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net debt rises with capex and working capital (₹ cr)', unit: 'Net debt (₹ crore), year-end', x: ['Mar-26', ...YRS.map(y => 'Mar-' + y.slice(2, 4))], series: [{ name: 'Net debt', values: X.cashPath.map(v => Math.round(-v)), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (engine path)' },
    ] },
    { callout: '**So what:** shareholders have paid for capacity up front. The test of management is whether Magnum earns 15%+ on capital when full (CRISIL\'s upgrade trigger is ROCE above 15%); until it does, growth destroys some value at a 12.5% cost of equity.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Desai family (Ashwin, Purnima, Rohan and Aman Desai and four family trusts) owned ${OW.promoters}% at Jun-2026; nothing is pledged. Purnima Desai sold ~89.8 lakh shares (6.8%) in Jun-2025 to bring public holding to the 25% minimum required within three years of listing; no new shares were issued. Foreign investors owned ${OW.fiis}% and domestic institutions ${OW.diis}% at Jun-2026; ${n0(OW.shareholders)} shareholders.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders (promoter entities, Mar-2026)', head: ['Holder', '% of shares', 'As of'], rows: OW.named.map(h => [h.holder, `${h.pct}%`, h.asOf]), source: 'AR FY26 note 21; Screener shareholding (Jun-2026). Institutional holders above 1% not read (gap).' } },
  { callout: '**Our read:** a tightly held stock (free float ~25%), which can make the price volatile. Promoter selling was regulatory, not a signal. Institutional ownership is low (~18%) for a ₹22,000 cr company, so index inclusion and new institutional buying have supported the price.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: a capable family team with full control; modest pay, a non-independent chairman, limited disclosure',
  blocks: [
    { p: 'Aether is run by the Desai family: Ashwin Desai (Managing Director), Purnima Desai, Rohan Desai (operations and commercial) and Dr Aman Desai (R&D; ex-Dow) as whole-time directors. The chairman, Kamalvijay Tulsian, is non-executive but not independent. The CFO is Faiz Nagariya; the CTO, Dr James Ringer, spent 30+ years at Dow. Executive directors were paid ₹6.7 cr in FY26 (~2.3% of PBT).' },
    { verdicts: [
      ['Promoter control', 'Moderate', '74.9% family holding; four family members on the board', 'Aligned, but minorities have little say'],
      ['Board', 'Moderate', 'Non-executive, non-independent chairman; independent directors meet the legal minimum', 'Adequate'],
      ['Audit', 'Moderate', 'Suresh I Surana & Associates; clean opinion; CARO flags short-term debt used for capex', 'No qualification'],
      ['Related parties', 'Moderate', 'Industrial premises taken from related parties (audit-committee approved); no loans to promoters', 'Small, but watch'],
      ['Pay', 'Strong', '₹6.7 cr for four executive directors (~2.3% of PBT)', 'Reasonable'],
      ['Disclosure', 'Weak', 'No site-wise or contract-wise data; no revenue guidance; largest customer unnamed', 'Hard to track the key contracts'],
      ['Safety', 'Weak', 'Two fires in 28 months (Nov-2023 at Site 2; Mar-2026 at an external warehouse)', 'Insurance costs and execution risk'],
    ], head: ['Area', 'Score', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR FY26 (Corporate Governance Report, notes 21, 43, 53); calls; GAM Research' },
    { callout: '**Overall: AMBER.** We see no sign of minority abuse and pay is modest. The concerns are disclosure (investors cannot see contract economics or Magnum\'s progress) and safety.' },
  ],
};

module.exports = { moat, margins, earnings, capital, ownership, governance };
